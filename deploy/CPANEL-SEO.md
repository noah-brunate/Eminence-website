# Apply the Google indexing fixes in cPanel

## What this release changes

- Public pages declare their own canonical URL under `https://eminence.co.ug`, without query parameters or trailing slashes.
- Static pages have separate search titles and descriptions, editable under CMS → Page text & links → Seo. Product and article metadata use their published names, taglines, titles, and excerpts.
- The two flagged blog articles receive distinct bodies only where their saved body is still the identical starter text. Custom drafts and published content are preserved independently. Review their content in CMS → Posts.
- `/index.html` redirects permanently to `/` when the Node application serves the frontend. The Apache rules below make this work when cPanel serves `public_html` directly.
- `/egra/` returns 404 because it does not exist. It should remain excluded from Google. Remove its explicit Apache rule when an application is launched there.
- Missing pages rendered by React receive `noindex`. Direct requests handled by Node return a genuine 404 for missing pages and missing product/article slugs.
- The sitemap at `/api/sitemap.xml` contains public routes and published CMS products and posts. It excludes drafts, unpublished records, admin, `/egra/`, and `/index.html`. The optional Apache alias also exposes `/sitemap.xml`.

## 1. Deploy the build

The project root build command is:

```bash
pnpm run build:cpanel
```

Deploy the complete compiled `artifacts/api-server/dist` directory to the location used by the existing Node application startup file. In cPanel, find the actual application root under Setup Node.js App (the name of this tool may vary by host). Keep the existing environment configuration and uploads folder.

From the same repository location where you previously ran your public-file copy, use:

```bash
rsync -av --exclude='googleebfc21d97d78b4b7.html' \
  artifacts/api-server/dist/public/ ../../public_html/
```

If `rsync` is unavailable:

```bash
for file in artifacts/api-server/dist/public/*; do
  [ "$(basename "$file")" = "googleebfc21d97d78b4b7.html" ] && continue
  cp -rf "$file" ../../public_html/
done
```

The `../../public_html/` destination is based on your existing command; verify that it is the document root for `eminence.co.ug` before running it. These commands update frontend assets. Deploy the compiled API too, so its sitemap and content upgrades are present. Restart the Node application after deployment.

## 2. Merge the Apache rules

1. Open cPanel → Files → File Manager.
2. Enable Show Hidden Files (dotfiles), usually under Settings in the Jupiter interface.
3. Open the document root for `eminence.co.ug` (normally `public_html`).
4. Download the existing `.htaccess` as a backup before editing.
5. Open `.htaccess` and paste the contents of `deploy/cpanel-seo-rules.conf` at its top, before the existing React fallback rules.
6. Keep all existing Passenger, Node, `/api`, Python application, and hosting-provider configuration below the new block. Do not replace the whole file with the snippet.
7. Save and check the URLs below immediately. If the site returns HTTP 500 or redirects repeatedly, restore the backup and have the hosting provider check which rule conflicts with its configuration.

The index redirect checks `THE_REQUEST` deliberately: an internal rewrite of `/blog` to `index.html` must not redirect the visitor to the homepage. Do not replace it with an unconditional `Redirect 301 /index.html /` directive.

The public-file copy command does not transfer this rules file into `.htaccess`; merging it is a separate step. No cPanel-generated application configuration is overwritten by the build.

## 3. Prefer HTTPS and the main hostname

In cPanel → Domains, enable Force HTTPS Redirect for `eminence.co.ug` if that control is available and the domain has a valid certificate. The supplied Apache block redirects `www.eminence.co.ug` to `eminence.co.ug`. It does not redirect `stockflow.eminence.co.ug` or other subdomains.

Keep internal website links, canonical URLs, and the sitemap on `https://eminence.co.ug`.

## 4. Verify after deployment

From a terminal:

```bash
curl -I https://eminence.co.ug/index.html
curl -I https://eminence.co.ug/egra/
curl -I https://www.eminence.co.ug/blog
curl -I https://eminence.co.ug/api/sitemap.xml
```

Expected results:

| Address | Expected response |
| --- | --- |
| `/index.html` | 301 redirect to `https://eminence.co.ug/` |
| `/egra/` | 404; no redirect to the homepage |
| `https://www.eminence.co.ug/blog` | 301 redirect to `https://eminence.co.ug/blog` |
| `/api/sitemap.xml` | 200 with XML, not an HTML page or a login screen |
| `/blog` and existing article URLs | The actual blog page/article loads; no missing-page message |

Open the homepage, `/blog`, both reported articles, and `/testimonials` in a browser. On each page, inspect the rendered head for one canonical element with that page's own URL. The homepage canonical is `https://eminence.co.ug/`; an article canonical includes its full `/blog/article-slug` path.

The static cPanel frontend uses JavaScript to insert its canonical and page metadata. Check rendered HTML with Search Console's URL Inspection tool; View Source alone will not show those injected elements. Do not add a homepage canonical to the shared `index.html` file, since cPanel uses it to serve multiple routes.

Check the two flagged articles for distinct content. If they had already been edited in the CMS, the upgrade preserves those edits: review and publish distinct content yourself if those custom versions are also duplicated.

If the dedicated Testimonials page is intentionally hidden or empty, decide whether it should be indexed before requesting indexing. The homepage review-section setting is separate from the dedicated page.

## 5. Ask Google to check again

1. Open the Search Console property for `eminence.co.ug`.
2. Under Sitemaps, submit `https://eminence.co.ug/api/sitemap.xml` (or `api/sitemap.xml` if the form supplies the site prefix).
3. Use URL Inspection → Test live URL for the homepage, blog listing, two reported articles, and Testimonials if that page is intended to appear in search. Check rendered content and the canonical declaration.
4. Request indexing for those valid pages.
5. In Indexing → Pages, open each affected report and choose Validate Fix where available.
6. After Google recrawls, inspect the Google-selected canonical again. `/index.html` should be treated as a redirect; `/egra/` should be a genuine missing page. Those two addresses do not need to be indexed.

Google decides whether and when to index a page. Canonical declarations and sitemap submission are signals, not guarantees. The old reports may remain until the URLs are recrawled.

## References

- Canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- JavaScript canonicals and soft 404s: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- cPanel manual redirects and dotfiles: https://docs.cpanel.net/knowledge-base/general-systems-administration/how-to-configure-redirects-manually/
