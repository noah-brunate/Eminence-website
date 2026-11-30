UPDATE "site_content"
SET
  "data" = CASE
    WHEN "data"->>'012' = 'Core Capabilities'
      THEN jsonb_set("data", '{012}', '"Core Services"'::jsonb)
    ELSE "data"
  END,
  "published_data" = CASE
    WHEN "published_data"->>'012' = 'Core Capabilities'
      THEN jsonb_set("published_data", '{012}', '"Core Services"'::jsonb)
    ELSE "published_data"
  END,
  "version" = "version" + 1,
  "updated_at" = now()
WHERE "kind" = 'pages'
  AND "id" = 'home'
  AND (
    "data"->>'012' = 'Core Capabilities'
    OR "published_data"->>'012' = 'Core Capabilities'
  );
