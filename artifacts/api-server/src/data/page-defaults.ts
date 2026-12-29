import { seoFields } from "./seo-fields";
import { liveProductFields } from "./live-product-fields";
import { homeEnhancements } from "./home-enhancements";
// Existing website copy. Seeded once; edits are stored in PostgreSQL.
export const pageDefaults = {
  about: {
    "001": {
      label: "Radical Focus",
      value: "Radical Focus",
      kind: "text",
    },
    "002": {
      label:
        "We do not get distracted by the latest shiny framework. We choose the right tool for the j",
      value:
        "We do not get distracted by the latest shiny framework. We choose the right tool for the job, optimizing for stability and maintainability over hype.",
      kind: "text",
    },
    "003": {
      label: "Uncompromising Craft",
      value: "Uncompromising Craft",
      kind: "text",
    },
    "004": {
      label:
        "Good enough is a failure condition. We engineer systems designed to withstand edge cases, ",
      value:
        "Good enough is a failure condition. We engineer systems designed to withstand edge cases, traffic spikes, and the test of time.",
      kind: "text",
    },
    "005": {
      label: "Default Secure",
      value: "Default Secure",
      kind: "text",
    },
    "006": {
      label:
        "Security is not a feature added at the end of a sprint. It is foundational to every archit",
      value:
        "Security is not a feature added at the end of a sprint. It is foundational to every architectural decision we make.",
      kind: "text",
    },
    "007": {
      label: "Egoless Collaboration",
      value: "Egoless Collaboration",
      kind: "text",
    },
    "008": {
      label:
        "The best idea wins, regardless of title. We partner closely with our clients, treating the",
      value:
        "The best idea wins, regardless of title. We partner closely with our clients, treating their success as our only metric.",
      kind: "text",
    },
    "009": {
      label: "We engineer the",
      value: "We engineer the ",
      kind: "text",
    },
    "010": {
      label: "foundation",
      value: "foundation",
      kind: "text",
    },
    "011": {
      label: "for digital leaders.",
      value: " for digital leaders.",
      kind: "text",
    },
    "012": {
      label:
        "EMINENCE was founded on a simple premise: enterprise software is too fragile. We assemble ",
      value:
        "EMINENCE was founded on a simple premise: enterprise software is too fragile. We assemble elite engineering teams to build resilient systems for companies that cannot afford to fail.",
      kind: "text",
    },
    "013": {
      label: "Founded 2018",
      value: "Founded 2018",
      kind: "text",
    },
    "014": {
      label: "Born from the frustration of fragile systems.",
      value: "Born from the frustration of fragile systems.",
      kind: "text",
    },
    "015": {
      label: "Our Story",
      value: "Our Story",
      kind: "text",
    },
    "016": {
      label:
        "EMINENCE began when a group of senior infrastructure engineers grew tired of fixing the sa",
      value:
        "EMINENCE began when a group of senior infrastructure engineers grew tired of fixing the same architectural mistakes across different companies.",
      kind: "text",
    },
    "017": {
      label:
        "We saw organizations pouring millions into superficial digital transformations while their",
      value:
        "We saw organizations pouring millions into superficial digital transformations while their core infrastructure crumbled under load. Tech debt was treated as a cost of doing business rather than an existential risk.",
      kind: "text",
    },
    "018": {
      label:
        "We built this company to be the antidote. A technology partner that tells the hard truths,",
      value:
        "We built this company to be the antidote. A technology partner that tells the hard truths, writes defensive code, and architects for the worst-case scenario. Over the years, we've rescued failing projects, migrated monoliths to the cloud without downtime, and built zero-to-one products that process billions of events.",
      kind: "text",
    },
    "019": {
      label: "Our Core Values",
      value: "Our Core Values",
      kind: "text",
    },
    "020": {
      label:
        "The principles that govern how we write code, design systems, and interact with our partne",
      value:
        "The principles that govern how we write code, design systems, and interact with our partners.",
      kind: "text",
    },
    "021": {
      label: "Join the Elite",
      value: "Join the Elite",
      kind: "text",
    },
    "022": {
      label:
        "We are always looking for exceptional engineers who care deeply about their craft. If you ",
      value:
        "We are always looking for exceptional engineers who care deeply about their craft. If you want to solve hard problems with smart people, we should talk.",
      kind: "text",
    },
    "023": {
      label: "View Open Roles",
      value: "View Open Roles ",
      kind: "text",
    },
  },
  "blog-post": {
    "001": {
      label: "Back to Blog",
      value: "Back to Blog",
      kind: "text",
    },
    "002": {
      label: "Engineering Team",
      value: "Engineering Team",
      kind: "text",
    },
    "018": {
      label: "Enjoyed this article?",
      value: "Enjoyed this article?",
      kind: "text",
    },
    "019": {
      label: "Share on Twitter",
      value: "Share on Twitter",
      kind: "text",
    },
    "020": {
      label: "Share on LinkedIn",
      value: "Share on LinkedIn",
      kind: "text",
    },
  },
  blog: {
    "001": {
      label: "Engineering",
      value: "Engineering ",
      kind: "text",
    },
    "002": {
      label: "Insights",
      value: "Insights",
      kind: "text",
    },
    "003": {
      label:
        "Technical deep-dives, architectural case studies, and engineering culture thoughts from th",
      value:
        "Technical deep-dives, architectural case studies, and engineering culture thoughts from the EMINENCE team.",
      kind: "text",
    },
    "004": {
      label: "Never miss an update",
      value: "Never miss an update",
      kind: "text",
    },
    "005": {
      label:
        "Get our latest technical articles and company news delivered straight to your inbox.",
      value:
        "Get our latest technical articles and company news delivered straight to your inbox.",
      kind: "text",
    },
    "006": {
      label: "Subscribe to Newsletter",
      value: "Subscribe to Newsletter",
      kind: "text",
    },
  },
  careers: {
    "001": {
      label: "Application Submitted",
      value: "Application Submitted",
      kind: "text",
    },
    "002": {
      label: "We'll review your details and get back to you soon.",
      value: "We'll review your details and get back to you soon.",
      kind: "text",
    },
    "003": {
      label: "Submission Failed",
      value: "Submission Failed",
      kind: "text",
    },
    "004": {
      label: "There was an error submitting your application.",
      value: "There was an error submitting your application.",
      kind: "text",
    },
    "005": {
      label: "Join the Team",
      value: "Join the Team",
      kind: "text",
    },
    "006": {
      label: "Do the best work of your",
      value: "Do the best work of your ",
      kind: "text",
    },
    "007": {
      label: "career.",
      value: "career.",
      kind: "text",
    },
    "008": {
      label:
        "We're a team of engineers, designers, and strategists obsessed with craft. We tackle hard ",
      value:
        "We're a team of engineers, designers, and strategists obsessed with craft. We tackle hard problems, write elegant code, and build infrastructure that matters.",
      kind: "text",
    },
    "009": {
      label: "Remote-First",
      value: "Remote-First",
      kind: "text",
    },
    "010": {
      label: "Work from anywhere in the world.",
      value: "Work from anywhere in the world.",
      kind: "text",
    },
    "011": {
      label: "Top-Tier Gear",
      value: "Top-Tier Gear",
      kind: "text",
    },
    "012": {
      label: "Latest M-series MacBooks and home office stipend.",
      value: "Latest M-series MacBooks and home office stipend.",
      kind: "text",
    },
    "013": {
      label: "Continuous Learning",
      value: "Continuous Learning",
      kind: "text",
    },
    "014": {
      label: "Generous budget for courses, books, and conferences.",
      value: "Generous budget for courses, books, and conferences.",
      kind: "text",
    },
    "015": {
      label: "Focus Time",
      value: "Focus Time",
      kind: "text",
    },
    "016": {
      label: "No-meeting days and asynchronous communication default.",
      value: "No-meeting days and asynchronous communication default.",
      kind: "text",
    },
    "017": {
      label: "Open Positions",
      value: "Open Positions",
      kind: "text",
    },
    "018": {
      label: "Apply Now",
      value: "Apply Now ",
      kind: "text",
    },
    "019": {
      label: "No open roles currently",
      value: "No open roles currently",
      kind: "text",
    },
    "020": {
      label: "We are not actively hiring right now, but check back soon.",
      value: "We are not actively hiring right now, but check back soon.",
      kind: "text",
    },
    "021": {
      label: "Apply for",
      value: "Apply for ",
      kind: "text",
    },
    "022": {
      label:
        "Submit your details below and our team will review your application.",
      value:
        "Submit your details below and our team will review your application.",
      kind: "text",
    },
    "023": {
      label: "Full Name",
      value: "Full Name",
      kind: "text",
    },
    "024": {
      label: "Email Address",
      value: "Email Address",
      kind: "text",
    },
    "025": {
      label: "LinkedIn Profile (Optional)",
      value: "LinkedIn Profile (Optional)",
      kind: "text",
    },
    "026": {
      label: "https://linkedin.com/in/...",
      value: "https://linkedin.com/in/...",
      kind: "text",
    },
    "027": {
      label: "Cover Note (Optional)",
      value: "Cover Note (Optional)",
      kind: "text",
    },
    "028": {
      label: "Why are you interested in this role?",
      value: "Why are you interested in this role?",
      kind: "text",
    },
    "029": {
      label: "Cancel",
      value: "Cancel",
      kind: "text",
    },
  },
  contact: {
    "001": {
      label: "Submission Failed",
      value: "Submission Failed",
      kind: "text",
    },
    "002": {
      label: "There was an error sending your message. Please try again.",
      value: "There was an error sending your message. Please try again.",
      kind: "text",
    },
    "003": {
      label: "Get in",
      value: "Get in ",
      kind: "text",
    },
    "004": {
      label: "Touch",
      value: "Touch",
      kind: "text",
    },
    "005": {
      label:
        "Whether you have a specific project in mind or just want to explore possibilities, our eng",
      value:
        "Whether you have a specific project in mind or just want to explore possibilities, our engineering team is ready to listen.",
      kind: "text",
    },
    "006": {
      label: "Contact Information",
      value: "Contact Information",
      kind: "text",
    },
    "007": {
      label: "Global HQ",
      value: "Global HQ",
      kind: "text",
    },
    "008": {
      label: "100 Technology Drive",
      value: "100 Technology Drive",
      kind: "text",
    },
    "009": {
      label: "Suite 400",
      value: "Suite 400",
      kind: "text",
    },
    "010": {
      label: "San Francisco, CA 94107",
      value: "San Francisco, CA 94107",
      kind: "text",
    },
    "011": {
      label: "Email",
      value: "Email",
      kind: "text",
    },
    "012": {
      label: "mailto:info@eminence.co.ug",
      value: "mailto:info@eminence.co.ug",
      kind: "link",
    },
    "013": {
      label: "info@eminence.co.ug",
      value: "info@eminence.co.ug",
      kind: "text",
    },
    "014": {
      label: "Phone",
      value: "Phone",
      kind: "text",
    },
    "015": {
      label: "tel:+18005550199",
      value: "tel:+18005550199",
      kind: "link",
    },
    "016": {
      label: "+1 (800) 555-0199",
      value: "+1 (800) 555-0199",
      kind: "text",
    },
    "017": {
      label: "Message Sent",
      value: "Message Sent",
      kind: "text",
    },
    "018": {
      label:
        "Thank you for reaching out. A member of our engineering team will get back to you within 2",
      value:
        "Thank you for reaching out. A member of our engineering team will get back to you within 24 hours.",
      kind: "text",
    },
    "019": {
      label: "Send another message",
      value: "Send another message",
      kind: "text",
    },
    "020": {
      label: "Send a Message",
      value: "Send a Message",
      kind: "text",
    },
    "021": {
      label: "Full Name",
      value: "Full Name",
      kind: "text",
    },
    "022": {
      label: "John Doe",
      value: "John Doe",
      kind: "text",
    },
    "023": {
      label: "Email Address",
      value: "Email Address",
      kind: "text",
    },
    "024": {
      label: "john@company.com",
      value: "john@company.com",
      kind: "text",
    },
    "025": {
      label: "Company (Optional)",
      value: "Company (Optional)",
      kind: "text",
    },
    "026": {
      label: "Acme Corp",
      value: "Acme Corp",
      kind: "text",
    },
    "027": {
      label: "Service of Interest",
      value: "Service of Interest",
      kind: "text",
    },
    "028": {
      label: "General Inquiry",
      value: "General Inquiry",
      kind: "text",
    },
    "029": {
      label: "Software Solutions",
      value: "Software Solutions",
      kind: "text",
    },
    "030": {
      label: "Cloud Hosting",
      value: "Cloud Hosting",
      kind: "text",
    },
    "031": {
      label: "Consultancy",
      value: "Consultancy",
      kind: "text",
    },
    "032": {
      label: "Products",
      value: "Products",
      kind: "text",
    },
    "033": {
      label: "Message",
      value: "Message",
      kind: "text",
    },
    "034": {
      label: "How can we help you?",
      value: "How can we help you?",
      kind: "text",
    },
    "035": {
      label: "Website",
      value: "Website",
      kind: "text",
    },
  },
  home: {
    ...liveProductFields,
    ...homeEnhancements,
    "001": {
      label: "+",
      value: "+",
      kind: "text",
    },
    "002": {
      label: "Technology that works for your business",
      value: "Technology that works for your business",
      kind: "text",
    },
    "003": {
      label: "Engineering the Future,",
      value: "Build better systems. ",
      kind: "text",
    },
    "004": {
      label: "Move your business forward.",
      value: "Move your business forward.",
      kind: "text",
    },
    "005": {
      label:
        "Precision-engineered software, cloud infrastructure, and deep technical consultancy for co",
      value:
        "Custom software, dependable cloud hosting, and practical technology advice to simplify your operations and support your growth.",
      kind: "text",
    },
    "006": {
      label: "Discuss Your Project",
      value: "Discuss Your Project",
      kind: "text",
    },
    "007": {
      label: "Our Services",
      value: "Our Services",
      kind: "text",
    },
    "008": {
      label: "Clients Served",
      value: "Clients Served",
      kind: "text",
    },
    "009": {
      label: "Projects Delivered",
      value: "Projects Delivered",
      kind: "text",
    },
    "010": {
      label: "Engineers",
      value: "Engineers",
      kind: "text",
    },
    "011": {
      label: "Countries",
      value: "Countries",
      kind: "text",
    },
    "012": {
      label: "Core Services",
      value: "Core Services",
      kind: "text",
    },
    "013": {
      label:
        "End-to-end technical excellence spanning custom development, robust infrastructure, and st",
      value:
        "End-to-end technical excellence spanning custom development, robust infrastructure, and strategic advisory.",
      kind: "text",
    },
    "014": {
      label: "Software Solutions",
      value: "Software Solutions",
      kind: "text",
    },
    "015": {
      label:
        "Bespoke enterprise applications, scalable architectures, and modern web platforms built fo",
      value:
        "Replace manual work with custom applications, websites, and connected systems built around your team.",
      kind: "text",
    },
    "016": {
      label: "Learn more",
      value: "Learn more",
      kind: "text",
    },
    "017": {
      label: "Cloud Hosting",
      value: "Cloud Hosting",
      kind: "text",
    },
    "018": {
      label:
        "High-availability infrastructure, seamless migrations, and managed DevOps for mission-crit",
      value:
        "Keep your applications running with cloud hosting, migration planning, and infrastructure management.",
      kind: "text",
    },
    "019": {
      label: "Learn more",
      value: "Learn more",
      kind: "text",
    },
    "020": {
      label: "Consultancy",
      value: "Consultancy",
      kind: "text",
    },
    "021": {
      label:
        "Strategic tech leadership, architecture audits, and digital transformation roadmaps for sc",
      value:
        "Make informed technology decisions with architecture reviews, technical guidance, and a practical delivery roadmap.",
      kind: "text",
    },
    "022": {
      label: "Learn more",
      value: "Learn more",
      kind: "text",
    },
    "023": {
      label: "Proprietary Products",
      value: "Proprietary Products",
      kind: "text",
    },
    "024": {
      label:
        "Access our suite of internal tools and SaaS products designed to accelerate development an",
      value:
        "Access our suite of internal tools and SaaS products designed to accelerate development and deployment.",
      kind: "text",
    },
    "025": {
      label: "View portfolio",
      value: "View portfolio",
      kind: "text",
    },
    "026": {
      label: "Featured Products",
      value: "Featured Products",
      kind: "text",
    },
    "027": {
      label:
        "Tools engineered by our team to solve complex industry challenges.",
      value:
        "Tools engineered by our team to solve complex industry challenges.",
      kind: "text",
    },
    "028": {
      label: "View All Products",
      value: "View All Products",
      kind: "text",
    },
    "029": {
      label: "Explore product",
      value: "Explore product",
      kind: "text",
    },
    "030": {
      label: "No products available at the moment.",
      value: "No products available at the moment.",
      kind: "text",
    },
    "031": {
      label: "Trusted by Leaders",
      value: "Trusted by Leaders",
      kind: "text",
    },
    "032": {
      label:
        "Don't just take our word for it. Here's what our clients have to say about working with EM",
      value:
        "Don't just take our word for it. Here's what our clients have to say about working with EMINENCE.",
      kind: "text",
    },
    "033": {
      label: '"',
      value: '"',
      kind: "text",
    },
    "034": {
      label: '"',
      value: '"',
      kind: "text",
    },
    "035": {
      label: ",",
      value: ", ",
      kind: "text",
    },
    "036": {
      label: "Engineering Insights",
      value: "Engineering Insights",
      kind: "text",
    },
    "037": {
      label:
        "Latest thoughts, case studies, and technical deep-dives from our team.",
      value:
        "Latest thoughts, case studies, and technical deep-dives from our team.",
      kind: "text",
    },
    "038": {
      label: "Read Our Blog",
      value: "Read Our Blog",
      kind: "text",
    },
    "039": {
      label: "Read article",
      value: "Read article",
      kind: "text",
    },
    "040": {
      label: "Ready to scale your infrastructure?",
      value: "Ready to scale your infrastructure?",
      kind: "text",
    },
    "041": {
      label:
        "Partner with EMINENCE to build, scale, and optimize your technical operations.",
      value:
        "Partner with EMINENCE to build, scale, and optimize your technical operations.",
      kind: "text",
    },
    "042": {
      label: "Talk to an Expert",
      value: "Talk to an Expert",
      kind: "text",
    },
    "043": {
      label: "Book Consultation",
      value: "Book Consultation",
      kind: "text",
    },
  },
  "not-found": {
    "001": {
      label: "404",
      value: "404",
      kind: "text",
    },
    "002": {
      label: "Page not found",
      value: "Page not found",
      kind: "text",
    },
    "003": {
      label: "The page you're looking for doesn't exist or has been moved.",
      value: "The page you're looking for doesn't exist or has been moved.",
      kind: "text",
    },
    "004": {
      label: "Go Back",
      value: "Go Back",
      kind: "text",
    },
    "005": {
      label: "Return Home",
      value: "Return Home",
      kind: "text",
    },
  },
  privacy: {
    "001": {
      label: "Privacy Policy",
      value: "Privacy Policy",
      kind: "text",
    },
    "002": {
      label: "Last updated:",
      value: "Last updated: ",
      kind: "text",
    },
    "003": {
      label:
        "At EMINENCE, we take your privacy seriously. This Privacy Policy explains how we collect, ",
      value:
        "At EMINENCE, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.",
      kind: "text",
    },
    "004": {
      label: "1. Information We Collect",
      value: "1. Information We Collect",
      kind: "text",
    },
    "005": {
      label:
        "We may collect information about you in a variety of ways. The information we may collect ",
      value:
        "We may collect information about you in a variety of ways. The information we may collect on the Site includes:",
      kind: "text",
    },
    "006": {
      label: "Personal Data:",
      value: "Personal Data:",
      kind: "text",
    },
    "007": {
      label:
        "Personally identifiable information, such as your name, shipping address, email address, a",
      value:
        " Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information that you voluntarily give to us.",
      kind: "text",
    },
    "008": {
      label: "Derivative Data:",
      value: "Derivative Data:",
      kind: "text",
    },
    "009": {
      label:
        "Information our servers automatically collect when you access the Site, such as your IP ad",
      value:
        " Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.",
      kind: "text",
    },
    "010": {
      label: "2. Use of Your Information",
      value: "2. Use of Your Information",
      kind: "text",
    },
    "011": {
      label:
        "Having accurate information about you permits us to provide you with a smooth, efficient, ",
      value:
        "Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:",
      kind: "text",
    },
    "012": {
      label:
        "Deliver targeted advertising, newsletters, and other information regarding promotions and ",
      value:
        "Deliver targeted advertising, newsletters, and other information regarding promotions and the Site to you.",
      kind: "text",
    },
    "013": {
      label: "Email you regarding your account or order.",
      value: "Email you regarding your account or order.",
      kind: "text",
    },
    "014": {
      label:
        "Fulfill and manage purchases, orders, payments, and other transactions related to the Site",
      value:
        "Fulfill and manage purchases, orders, payments, and other transactions related to the Site.",
      kind: "text",
    },
    "015": {
      label:
        "Generate a personal profile about you to make future visits to the Site more personalized.",
      value:
        "Generate a personal profile about you to make future visits to the Site more personalized.",
      kind: "text",
    },
    "016": {
      label: "3. Disclosure of Your Information",
      value: "3. Disclosure of Your Information",
      kind: "text",
    },
    "017": {
      label:
        "We may share information we have collected about you in certain situations. Your informati",
      value:
        "We may share information we have collected about you in certain situations. Your information may be disclosed as follows:",
      kind: "text",
    },
    "018": {
      label: "By Law or to Protect Rights:",
      value: "By Law or to Protect Rights:",
      kind: "text",
    },
    "019": {
      label:
        "If we believe the release of information about you is necessary to respond to legal proces",
      value:
        " If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.",
      kind: "text",
    },
    "020": {
      label: "4. Security of Your Information",
      value: "4. Security of Your Information",
      kind: "text",
    },
    "021": {
      label:
        "We use administrative, technical, and physical security measures to help protect your pers",
      value:
        "We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.",
      kind: "text",
    },
    "022": {
      label: "5. Contact Us",
      value: "5. Contact Us",
      kind: "text",
    },
    "023": {
      label:
        "If you have questions or comments about this Privacy Policy, please contact us at:",
      value:
        "If you have questions or comments about this Privacy Policy, please contact us at: ",
      kind: "text",
    },
    "024": {
      label: "mailto:privacy@eminence.dev",
      value: "mailto:privacy@eminence.dev",
      kind: "link",
    },
    "025": {
      label: "privacy@eminence.dev",
      value: "privacy@eminence.dev",
      kind: "text",
    },
    "effective-date": {
      label: "Effective date",
      value: "September 8, 2026",
      kind: "text",
    },
  },
  "product-detail": {
    "001": {
      label: "Back to Products",
      value: "Back to Products",
      kind: "text",
    },
    "002": {
      label: "Request Demo",
      value: "Request Demo",
      kind: "text",
    },
    "003": {
      label: "Visit Website",
      value: "Visit Website",
      kind: "text",
    },
    "004": {
      label: "Overview",
      value: "Overview",
      kind: "text",
    },
    "005": {
      label: "Built on modern architectural principles,",
      value: "Built on modern architectural principles, ",
      kind: "text",
    },
    "006": {
      label:
        "was initially developed to solve internal challenges at EMINENCE before being packaged as ",
      value:
        " was initially developed to solve internal challenges at EMINENCE before being packaged as a robust enterprise solution. It integrates seamlessly into existing workflows while providing unparalleled visibility and control.",
      kind: "text",
    },
    "007": {
      label:
        "The platform prioritizes security, speed, and developer experience above all else. Every f",
      value:
        "The platform prioritizes security, speed, and developer experience above all else. Every feature has been battle-tested in high-traffic production environments.",
      kind: "text",
    },
    "008": {
      label: "Key Features",
      value: "Key Features",
      kind: "text",
    },
    "009": {
      label: "Enterprise-grade security",
      value: "Enterprise-grade security",
      kind: "text",
    },
    "010": {
      label: "High availability architecture",
      value: "High availability architecture",
      kind: "text",
    },
    "011": {
      label: "Comprehensive API access",
      value: "Comprehensive API access",
      kind: "text",
    },
    "012": {
      label: "Status",
      value: "Status",
      kind: "text",
    },
  },
  products: {
    "001": {
      label: "Proprietary",
      value: "Proprietary ",
      kind: "text",
    },
    "002": {
      label: "Products",
      value: "Products",
      kind: "text",
    },
    "003": {
      label:
        "Specialized software solutions engineered internally to solve complex operational challeng",
      value:
        "Specialized software solutions engineered internally to solve complex operational challenges. Available for enterprise deployment.",
      kind: "text",
    },
    "004": {
      label: "View Details",
      value: "View Details ",
      kind: "text",
    },
  },
  terms: {
    "001": {
      label: "Terms of Service",
      value: "Terms of Service",
      kind: "text",
    },
    "002": {
      label: "Last updated:",
      value: "Last updated: ",
      kind: "text",
    },
    "003": {
      label:
        'These Terms of Service ("Terms") govern your access to and use of the services, websites, ',
      value:
        'These Terms of Service ("Terms") govern your access to and use of the services, websites, and applications offered by EMINENCE (the "Service"). Please read these Terms carefully before using the Service.',
      kind: "text",
    },
    "004": {
      label: "1. Acceptance of Terms",
      value: "1. Acceptance of Terms",
      kind: "text",
    },
    "005": {
      label:
        "By accessing or using the Service, you agree to be bound by these Terms and our Privacy Po",
      value:
        "By accessing or using the Service, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you may not access or use the Service.",
      kind: "text",
    },
    "006": {
      label: "2. Use of Service",
      value: "2. Use of Service",
      kind: "text",
    },
    "007": {
      label:
        "You agree to use the Service only for lawful purposes and in accordance with these Terms. ",
      value:
        "You agree to use the Service only for lawful purposes and in accordance with these Terms. You are responsible for all of your activity in connection with the Service.",
      kind: "text",
    },
    "008": {
      label: "You must not:",
      value: "You must not:",
      kind: "text",
    },
    "009": {
      label:
        "Use the Service in any way that violates any applicable local, national, or international ",
      value:
        "Use the Service in any way that violates any applicable local, national, or international law or regulation.",
      kind: "text",
    },
    "010": {
      label:
        "Engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Service.",
      value:
        "Engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Service.",
      kind: "text",
    },
    "011": {
      label:
        "Attempt to gain unauthorized access to, interfere with, damage, or disrupt any parts of th",
      value:
        "Attempt to gain unauthorized access to, interfere with, damage, or disrupt any parts of the Service, the server on which the Service is stored, or any server, computer, or database connected to the Service.",
      kind: "text",
    },
    "012": {
      label: "3. Intellectual Property",
      value: "3. Intellectual Property",
      kind: "text",
    },
    "013": {
      label:
        "The Service and its entire contents, features, and functionality (including but not limite",
      value:
        "The Service and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by EMINENCE, its licensors, or other providers of such material and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.",
      kind: "text",
    },
    "014": {
      label: "4. Disclaimer of Warranties",
      value: "4. Disclaimer of Warranties",
      kind: "text",
    },
    "015": {
      label:
        'The Service is provided on an "AS IS" and "AS AVAILABLE" basis, without any warranties of ',
      value:
        'The Service is provided on an "AS IS" and "AS AVAILABLE" basis, without any warranties of any kind, either express or implied. EMINENCE disclaims all warranties, express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, and non-infringement.',
      kind: "text",
    },
    "016": {
      label: "5. Limitation of Liability",
      value: "5. Limitation of Liability",
      kind: "text",
    },
    "017": {
      label:
        "In no event shall EMINENCE, its affiliates, or their respective officers, directors, emplo",
      value:
        "In no event shall EMINENCE, its affiliates, or their respective officers, directors, employees, or agents be liable for any indirect, consequential, special, incidental, or punitive damages arising out of or related to your use of the Service.",
      kind: "text",
    },
    "018": {
      label: "6. Changes to Terms",
      value: "6. Changes to Terms",
      kind: "text",
    },
    "019": {
      label:
        "We reserve the right, at our sole discretion, to modify or replace these Terms at any time",
      value:
        "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.",
      kind: "text",
    },
    "020": {
      label: "7. Contact Information",
      value: "7. Contact Information",
      kind: "text",
    },
    "021": {
      label: "Questions about the Terms of Service should be sent to us at",
      value: "Questions about the Terms of Service should be sent to us at ",
      kind: "text",
    },
    "022": {
      label: "mailto:legal@eminence.dev",
      value: "mailto:legal@eminence.dev",
      kind: "link",
    },
    "023": {
      label: "legal@eminence.dev",
      value: "legal@eminence.dev",
      kind: "text",
    },
    "024": {
      label: ".",
      value: ".",
      kind: "text",
    },
    "effective-date": {
      label: "Effective date",
      value: "September 8, 2026",
      kind: "text",
    },
  },
  testimonials: {
    "001": {
      label: "Client",
      value: "Client ",
      kind: "text",
    },
    "002": {
      label: "Success",
      value: "Success",
      kind: "text",
    },
    "003": {
      label:
        "We measure our success entirely by the impact we have on our clients' businesses. Here is ",
      value:
        "We measure our success entirely by the impact we have on our clients' businesses. Here is what they have to say.",
      kind: "text",
    },
    "004": {
      label: '"',
      value: '"',
      kind: "text",
    },
    "005": {
      label: '"',
      value: '"',
      kind: "text",
    },
  },
  "services-cloud-hosting": {
    "001": {
      label: "Dedicated Infrastructure",
      value: "Dedicated Infrastructure",
      kind: "text",
    },
    "002": {
      label:
        "Isolated environments tailored for high-performance workloads, offering complete control a",
      value:
        "Isolated environments tailored for high-performance workloads, offering complete control and uncompromised security.",
      kind: "text",
    },
    "003": {
      label: "Multi-Cloud Strategy",
      value: "Multi-Cloud Strategy",
      kind: "text",
    },
    "004": {
      label:
        "Seamless deployment across AWS, GCP, and Azure. We architect for redundancy and vendor ind",
      value:
        "Seamless deployment across AWS, GCP, and Azure. We architect for redundancy and vendor independence.",
      kind: "text",
    },
    "005": {
      label: "Managed Databases",
      value: "Managed Databases",
      kind: "text",
    },
    "006": {
      label:
        "Automated backups, scaling, and maintenance for PostgreSQL, Redis, MongoDB, and specialize",
      value:
        "Automated backups, scaling, and maintenance for PostgreSQL, Redis, MongoDB, and specialized data stores.",
      kind: "text",
    },
    "007": {
      label: "Enterprise Security",
      value: "Enterprise Security",
      kind: "text",
    },
    "008": {
      label:
        "Zero-trust architecture, DDoS protection, WAF, and automated compliance auditing out of th",
      value:
        "Zero-trust architecture, DDoS protection, WAF, and automated compliance auditing out of the box.",
      kind: "text",
    },
    "009": {
      label: "Edge Compute",
      value: "Edge Compute",
      kind: "text",
    },
    "010": {
      label:
        "Deploy logic globally with our edge network integration, reducing latency to milliseconds ",
      value:
        "Deploy logic globally with our edge network integration, reducing latency to milliseconds for global users.",
      kind: "text",
    },
    "011": {
      label: "Observability",
      value: "Observability",
      kind: "text",
    },
    "012": {
      label:
        "Deep insights with integrated metrics, logs, and traces. AI-powered anomaly detection aler",
      value:
        "Deep insights with integrated metrics, logs, and traces. AI-powered anomaly detection alerts you before issues occur.",
      kind: "text",
    },
    "013": {
      label: "Infrastructure as a Service",
      value: "Infrastructure as a Service",
      kind: "text",
    },
    "014": {
      label: "Bulletproof",
      value: "Bulletproof ",
      kind: "text",
    },
    "015": {
      label: "Cloud Hosting",
      value: "Cloud Hosting",
      kind: "text",
    },
    "016": {
      label:
        "Mission-critical infrastructure engineered for scale. We manage the complexity of cloud op",
      value:
        "Mission-critical infrastructure engineered for scale. We manage the complexity of cloud operations so you can focus on shipping product.",
      kind: "text",
    },
    "017": {
      label: "Deploy with EMINENCE",
      value: "Deploy with EMINENCE",
      kind: "text",
    },
    "018": {
      label: "Engineered for Reliability",
      value: "Engineered for Reliability",
      kind: "text",
    },
    "019": {
      label:
        "Our infrastructure stack is built on industry best practices, combining raw performance wi",
      value:
        "Our infrastructure stack is built on industry best practices, combining raw performance with unparalleled stability.",
      kind: "text",
    },
    "020": {
      label: "Modern Stack, Zero Compromise",
      value: "Modern Stack, Zero Compromise",
      kind: "text",
    },
    "021": {
      label:
        "We don't do shared hosting. Every deployment is containerized, orchestrated via Kubernetes",
      value:
        "We don't do shared hosting. Every deployment is containerized, orchestrated via Kubernetes, and geographically distributed. Whether you need a HIPAA-compliant healthcare platform or a low-latency fintech backend, our architecture adapts.",
      kind: "text",
    },
    "022": {
      label: "Request Architecture Review",
      value: "Request Architecture Review",
      kind: "text",
    },
    "023": {
      label: "cluster-status",
      value: "cluster-status",
      kind: "text",
    },
    "024": {
      label: "kubectl get nodes -o wide",
      value: " kubectl get nodes -o wide",
      kind: "text",
    },
    "025": {
      label: "READY",
      value: "READY",
      kind: "text",
    },
    "026": {
      label: "node-us-east-1a",
      value: "node-us-east-1a",
      kind: "text",
    },
    "027": {
      label: "v1.28.0",
      value: "v1.28.0",
      kind: "text",
    },
    "028": {
      label: "node-us-east-1b",
      value: "node-us-east-1b",
      kind: "text",
    },
    "029": {
      label: "v1.28.0",
      value: "v1.28.0",
      kind: "text",
    },
    "030": {
      label: "node-us-east-1c",
      value: "node-us-east-1c",
      kind: "text",
    },
    "031": {
      label: "v1.28.0",
      value: "v1.28.0",
      kind: "text",
    },
    "032": {
      label: "eminence scale --replicas=10",
      value: " eminence scale --replicas=10",
      kind: "text",
    },
    "033": {
      label: "SUCCESS",
      value: "SUCCESS",
      kind: "text",
    },
    "034": {
      label: "Scaling deployment/api-server...",
      value: "Scaling deployment/api-server...",
      kind: "text",
    },
    "035": {
      label: "Traffic routed via Anycast edge",
      value: "Traffic routed via Anycast edge",
      kind: "text",
    },
    "036": {
      label: "System operating at optimal parameters",
      value: "System operating at optimal parameters",
      kind: "text",
    },
    "037": {
      label: "Stop managing servers.",
      value: "Stop managing servers.",
      kind: "text",
    },
    "038": {
      label:
        "Let EMINENCE handle your infrastructure while your team focuses on writing code.",
      value:
        "Let EMINENCE handle your infrastructure while your team focuses on writing code.",
      kind: "text",
    },
    "039": {
      label: "Talk to an Infrastructure Expert",
      value: "Talk to an Infrastructure Expert",
      kind: "text",
    },
    "item-1": {
      label: "99.999% SLA Guarantee",
      value: "99.999% SLA Guarantee",
      kind: "text",
    },
    "item-2": {
      label: "Automated CI/CD Pipelines",
      value: "Automated CI/CD Pipelines",
      kind: "text",
    },
    "item-3": {
      label: "24/7/365 SRE Support",
      value: "24/7/365 SRE Support",
      kind: "text",
    },
    "item-4": {
      label: "Transparent Billing",
      value: "Transparent Billing",
      kind: "text",
    },
  },
  "services-consultancy": {
    "001": {
      label: "Consultation Request Sent",
      value: "Consultation Request Sent",
      kind: "text",
    },
    "002": {
      label: "Request Failed",
      value: "Request Failed",
      kind: "text",
    },
    "003": {
      label:
        "We couldn't send your consultation request. Please try again or email info@eminence.co.ug.",
      value:
        "We couldn't send your consultation request. Please try again or email info@eminence.co.ug.",
      kind: "text",
    },
    "004": {
      label: "Architecture Audits",
      value: "Architecture Audits",
      kind: "text",
    },
    "005": {
      label:
        "Deep-dive analysis of your current systems to identify bottlenecks, security flaws, and sc",
      value:
        "Deep-dive analysis of your current systems to identify bottlenecks, security flaws, and scaling limitations.",
      kind: "text",
    },
    "006": {
      label: "Team Augmentation",
      value: "Team Augmentation",
      kind: "text",
    },
    "007": {
      label:
        "Embedding senior engineering leadership into your teams to level up practices and deliver ",
      value:
        "Embedding senior engineering leadership into your teams to level up practices and deliver critical milestones.",
      kind: "text",
    },
    "008": {
      label: "Digital Transformation",
      value: "Digital Transformation",
      kind: "text",
    },
    "009": {
      label:
        "Strategic roadmapping to transition legacy enterprises into agile, technology-first organi",
      value:
        "Strategic roadmapping to transition legacy enterprises into agile, technology-first organizations.",
      kind: "text",
    },
    "010": {
      label: "Strategic Advisory",
      value: "Strategic Advisory",
      kind: "text",
    },
    "011": {
      label: "Clarity in",
      value: "Clarity in ",
      kind: "text",
    },
    "012": {
      label: "Complexity",
      value: "Complexity",
      kind: "text",
    },
    "013": {
      label:
        "Senior engineering leadership and strategic guidance for organizations facing critical tec",
      value:
        "Senior engineering leadership and strategic guidance for organizations facing critical technical inflection points.",
      kind: "text",
    },
    "014": {
      label: "Schedule a Session",
      value: "Schedule a Session",
      kind: "text",
    },
    "015": {
      label:
        "https://ui-avatars.com/api/?name=Eminence+Expert&background=0F6E56&color=fff",
      value:
        "https://ui-avatars.com/api/?name=Eminence+Expert&background=0F6E56&color=fff",
      kind: "image",
    },
    "016": {
      label: "Expert",
      value: "Expert",
      kind: "text",
    },
    "017": {
      label: "Principal Architect",
      value: "Principal Architect",
      kind: "text",
    },
    "018": {
      label: "Available for advisory",
      value: "Available for advisory",
      kind: "text",
    },
    "019": {
      label: "Topic",
      value: "Topic",
      kind: "text",
    },
    "020": {
      label: "Microservices Transition Strategy",
      value: "Microservices Transition Strategy",
      kind: "text",
    },
    "021": {
      label: "Duration",
      value: "Duration",
      kind: "text",
    },
    "022": {
      label: "60 Minutes",
      value: "60 Minutes",
      kind: "text",
    },
    "023": {
      label: "Advisory Focus Areas",
      value: "Advisory Focus Areas",
      kind: "text",
    },
    "024": {
      label:
        "We bring decades of collective engineering experience to solve high-stakes business challe",
      value:
        "We bring decades of collective engineering experience to solve high-stakes business challenges.",
      kind: "text",
    },
    "025": {
      label: "Book a Discovery Session",
      value: "Book a Discovery Session",
      kind: "text",
    },
    "026": {
      label:
        "A complimentary 45-minute consultation with a Principal Engineer to evaluate your technica",
      value:
        "A complimentary 45-minute consultation with a Principal Engineer to evaluate your technical needs.",
      kind: "text",
    },
    "027": {
      label: "Name",
      value: "Name",
      kind: "text",
    },
    "028": {
      label: "Jane Doe",
      value: "Jane Doe",
      kind: "text",
    },
    "029": {
      label: "Email",
      value: "Email",
      kind: "text",
    },
    "030": {
      label: "jane@company.com",
      value: "jane@company.com",
      kind: "text",
    },
    "031": {
      label: "Company",
      value: "Company",
      kind: "text",
    },
    "032": {
      label: "Acme Corp",
      value: "Acme Corp",
      kind: "text",
    },
    "033": {
      label: "Phone (Optional)",
      value: "Phone (Optional)",
      kind: "text",
    },
    "034": {
      label: "+256 700 000000",
      value: "+256 700 000000",
      kind: "text",
    },
    "035": {
      label: "Primary Topic",
      value: "Primary Topic",
      kind: "text",
    },
    "036": {
      label: "Select a topic...",
      value: "Select a topic...",
      kind: "text",
    },
    "037": {
      label: "Architecture Review",
      value: "Architecture Review",
      kind: "text",
    },
    "038": {
      label: "Cloud Migration Strategy",
      value: "Cloud Migration Strategy",
      kind: "text",
    },
    "039": {
      label: "Scaling Challenges",
      value: "Scaling Challenges",
      kind: "text",
    },
    "040": {
      label: "Team Augmentation",
      value: "Team Augmentation",
      kind: "text",
    },
    "041": {
      label: "Other",
      value: "Other",
      kind: "text",
    },
    "042": {
      label: "Preferred Date",
      value: "Preferred Date",
      kind: "text",
    },
    "043": {
      label: "Pick a date",
      value: "Pick a date",
      kind: "text",
    },
    "044": {
      label: "Preferred Time",
      value: "Preferred Time",
      kind: "text",
    },
    "045": {
      label: "Timezone",
      value: "Timezone",
      kind: "text",
    },
    "046": {
      label: "Additional Details (Optional)",
      value: "Additional Details (Optional)",
      kind: "text",
    },
    "047": {
      label: "Tell us briefly what you would like to discuss.",
      value: "Tell us briefly what you would like to discuss.",
      kind: "text",
    },
    "048": {
      label: "Website",
      value: "Website",
      kind: "text",
    },
    "item-1": {
      label: "Non-disclosure agreement guaranteed",
      value: "Non-disclosure agreement guaranteed",
      kind: "text",
    },
    "item-2": {
      label: "Direct access to senior leadership",
      value: "Direct access to senior leadership",
      kind: "text",
    },
    "item-3": {
      label: "Actionable technical roadmap delivered",
      value: "Actionable technical roadmap delivered",
      kind: "text",
    },
    "item-4": {
      label: "No commitment required",
      value: "No commitment required",
      kind: "text",
    },
  },
  "services-software-solutions": {
    "001": {
      label: "Enterprise Web Applications",
      value: "Enterprise Web Applications",
      kind: "text",
    },
    "002": {
      label:
        "Complex, scalable web platforms built with React, Node.js, and modern distributed architec",
      value:
        "Complex, scalable web platforms built with React, Node.js, and modern distributed architectures.",
      kind: "text",
    },
    "003": {
      label: "Mobile Experiences",
      value: "Mobile Experiences",
      kind: "text",
    },
    "004": {
      label:
        "Native and cross-platform mobile applications that deliver flawless performance on iOS and",
      value:
        "Native and cross-platform mobile applications that deliver flawless performance on iOS and Android.",
      kind: "text",
    },
    "005": {
      label: "UX/UI System Design",
      value: "UX/UI System Design",
      kind: "text",
    },
    "006": {
      label:
        "Comprehensive design systems that ensure consistency, accessibility, and delight across al",
      value:
        "Comprehensive design systems that ensure consistency, accessibility, and delight across all touchpoints.",
      kind: "text",
    },
    "007": {
      label: "System Integration",
      value: "System Integration",
      kind: "text",
    },
    "008": {
      label:
        "Connecting disparate legacy systems into unified, modern APIs via GraphQL and REST.",
      value:
        "Connecting disparate legacy systems into unified, modern APIs via GraphQL and REST.",
      kind: "text",
    },
    "009": {
      label: "Legacy Modernization",
      value: "Legacy Modernization",
      kind: "text",
    },
    "010": {
      label:
        "Safe, systematic rewriting of outdated monoliths into modular, maintainable microservices.",
      value:
        "Safe, systematic rewriting of outdated monoliths into modular, maintainable microservices.",
      kind: "text",
    },
    "011": {
      label: "MVP Acceleration",
      value: "MVP Acceleration",
      kind: "text",
    },
    "012": {
      label:
        "Rapid prototyping and development for startups needing to prove product-market fit quickly",
      value:
        "Rapid prototyping and development for startups needing to prove product-market fit quickly.",
      kind: "text",
    },
    "013": {
      label: "Custom Development",
      value: "Custom Development",
      kind: "text",
    },
    "014": {
      label: "Software that",
      value: "Software that ",
      kind: "text",
    },
    "015": {
      label: "Transforms",
      value: "Transforms",
      kind: "text",
    },
    "016": {
      label:
        "We don't just write code. We build elegant, robust, and scalable software solutions that d",
      value:
        "We don't just write code. We build elegant, robust, and scalable software solutions that drive real business value and outpace the competition.",
      kind: "text",
    },
    "017": {
      label: "Start a Project",
      value: "Start a Project",
      kind: "text",
    },
    "018": {
      label: "Code as Craft",
      value: "Code as Craft",
      kind: "text",
    },
    "019": {
      label:
        "At EMINENCE, we treat software engineering as a discipline requiring immense precision. We",
      value:
        "At EMINENCE, we treat software engineering as a discipline requiring immense precision. We abhor bloated codebases and technical debt.",
      kind: "text",
    },
    "020": {
      label:
        "Our process is rooted in modern agile methodologies, test-driven development, and continuo",
      value:
        "Our process is rooted in modern agile methodologies, test-driven development, and continuous integration. The result? Software that works exactly as intended, is easy to maintain, and scales effortlessly.",
      kind: "text",
    },
    "021": {
      label: "0%",
      value: "0%",
      kind: "text",
    },
    "022": {
      label: "Compromise on Quality",
      value: "Compromise on Quality",
      kind: "text",
    },
    "023": {
      label: "100%",
      value: "100%",
      kind: "text",
    },
    "024": {
      label: "Test Coverage Goal",
      value: "Test Coverage Goal",
      kind: "text",
    },
    "025": {
      label: "import",
      value: "import ",
      kind: "text",
    },
    "026": {
      label: "core",
      value: " core ",
      kind: "text",
    },
    "027": {
      label: "from",
      value: " from ",
      kind: "text",
    },
    "028": {
      label: "'@eminence/engine'",
      value: "'@eminence/engine'",
      kind: "text",
    },
    "029": {
      label: ";",
      value: ";",
      kind: "text",
    },
    "030": {
      label: "import",
      value: "import ",
      kind: "text",
    },
    "031": {
      label: "ScalableArch",
      value: " ScalableArch ",
      kind: "text",
    },
    "032": {
      label: "from",
      value: " from ",
      kind: "text",
    },
    "033": {
      label: "'@eminence/patterns'",
      value: "'@eminence/patterns'",
      kind: "text",
    },
    "034": {
      label: ";",
      value: ";",
      kind: "text",
    },
    "035": {
      label: "export default function",
      value: "export default function ",
      kind: "text",
    },
    "036": {
      label: "System",
      value: "System",
      kind: "text",
    },
    "037": {
      label: "()",
      value: "() ",
      kind: "text",
    },
    "038": {
      label: "const",
      value: "const",
      kind: "text",
    },
    "039": {
      label: "architecture =",
      value: " architecture = ",
      kind: "text",
    },
    "040": {
      label: "new",
      value: "new",
      kind: "text",
    },
    "041": {
      label: "ScalableArch",
      value: "ScalableArch",
      kind: "text",
    },
    "042": {
      label: "();",
      value: "();",
      kind: "text",
    },
    "043": {
      label: "architecture.",
      value: "architecture.",
      kind: "text",
    },
    "044": {
      label: "use",
      value: "use",
      kind: "text",
    },
    "045": {
      label: "(core.",
      value: "(core.",
      kind: "text",
    },
    "046": {
      label: "ResiliencePlugin",
      value: "ResiliencePlugin",
      kind: "text",
    },
    "047": {
      label: ");",
      value: ");",
      kind: "text",
    },
    "048": {
      label: "architecture.",
      value: "architecture.",
      kind: "text",
    },
    "049": {
      label: "optimize",
      value: "optimize",
      kind: "text",
    },
    "050": {
      label: "(",
      value: "(",
      kind: "text",
    },
    "051": {
      label: "'performance'",
      value: "'performance'",
      kind: "text",
    },
    "052": {
      label: ");",
      value: ");",
      kind: "text",
    },
    "053": {
      label: "// Build for the future, deploy today.",
      value: "// Build for the future, deploy today.",
      kind: "text",
    },
    "054": {
      label: "return",
      value: "return ",
      kind: "text",
    },
    "055": {
      label: "architecture.",
      value: "architecture.",
      kind: "text",
    },
    "056": {
      label: "build",
      value: "build",
      kind: "text",
    },
    "057": {
      label: "();",
      value: "();",
      kind: "text",
    },
    "058": {
      label: "~",
      value: "~",
      kind: "text",
    },
    "059": {
      label: "npm run deploy:production",
      value: " npm run deploy:production",
      kind: "text",
    },
    "060": {
      label: "Our Capabilities",
      value: "Our Capabilities",
      kind: "text",
    },
    "061": {
      label:
        "Full-stack expertise applied to solve highly specific business problems.",
      value:
        "Full-stack expertise applied to solve highly specific business problems.",
      kind: "text",
    },
    "062": {
      label: "Technologies We Master",
      value: "Technologies We Master",
      kind: "text",
    },
    "063": {
      label: "React / Next.js",
      value: "React / Next.js",
      kind: "text",
    },
    "064": {
      label: "Node / Nest",
      value: "Node / Nest",
      kind: "text",
    },
    "065": {
      label: "Go",
      value: "Go",
      kind: "text",
    },
    "066": {
      label: "PostgreSQL",
      value: "PostgreSQL",
      kind: "text",
    },
    "067": {
      label: "GraphQL",
      value: "GraphQL",
      kind: "text",
    },
    "068": {
      label: "TypeScript",
      value: "TypeScript",
      kind: "text",
    },
    "069": {
      label: "Build something extraordinary.",
      value: "Build something extraordinary.",
      kind: "text",
    },
    "070": {
      label:
        "Bring us your hardest technical challenges. We'll engineer the solution.",
      value:
        "Bring us your hardest technical challenges. We'll engineer the solution.",
      kind: "text",
    },
    "071": {
      label: "Discuss Your Project",
      value: "Discuss Your Project",
      kind: "text",
    },
  },
  layout: {
    "001": {
      label: "EMINENCE",
      value: "EMINENCE",
      kind: "text",
    },
    "002": {
      label: "Get in Touch",
      value: "Get in Touch",
      kind: "text",
    },
    "003": {
      label: "Get in Touch",
      value: "Get in Touch",
      kind: "text",
    },
    "004": {
      label: "Subscribed successfully!",
      value: "Subscribed successfully!",
      kind: "text",
    },
    "005": {
      label: "Check your inbox for confirmation.",
      value: "Check your inbox for confirmation.",
      kind: "text",
    },
    "006": {
      label: "Subscription failed",
      value: "Subscription failed",
      kind: "text",
    },
    "007": {
      label: "Please try again later.",
      value: "Please try again later.",
      kind: "text",
    },
    "008": {
      label:
        "Engineering the Future, One Solution at a Time. Precision, depth, and results you can trus",
      value:
        "Engineering the Future, One Solution at a Time. Precision, depth, and results you can trust.",
      kind: "text",
    },
    "009": {
      label: "#",
      value: "#",
      kind: "link",
    },
    "010": {
      label: "#",
      value: "#",
      kind: "link",
    },
    "011": {
      label: "#",
      value: "#",
      kind: "link",
    },
    "012": {
      label: "Company",
      value: "Company",
      kind: "text",
    },
    "013": {
      label: "About Us",
      value: "About Us",
      kind: "text",
    },
    "014": {
      label: "Careers",
      value: "Careers",
      kind: "text",
    },
    "015": {
      label: "Blog",
      value: "Blog",
      kind: "text",
    },
    "016": {
      label: "Contact",
      value: "Contact",
      kind: "text",
    },
    "017": {
      label: "Services",
      value: "Services",
      kind: "text",
    },
    "018": {
      label: "Software Solutions",
      value: "Software Solutions",
      kind: "text",
    },
    "019": {
      label: "Cloud Hosting",
      value: "Cloud Hosting",
      kind: "text",
    },
    "020": {
      label: "Consultancy",
      value: "Consultancy",
      kind: "text",
    },
    "021": {
      label: "Our Products",
      value: "Our Products",
      kind: "text",
    },
    "022": {
      label: "Newsletter",
      value: "Newsletter",
      kind: "text",
    },
    "023": {
      label: "Stay updated with our latest news and engineering insights.",
      value: "Stay updated with our latest news and engineering insights.",
      kind: "text",
    },
    "024": {
      label: "Enter your email",
      value: "Enter your email",
      kind: "text",
    },
    "025": {
      label: "©",
      value: "© ",
      kind: "text",
    },
    "026": {
      label: "EMINENCE Inc. All rights reserved.",
      value: " EMINENCE Inc. All rights reserved.",
      kind: "text",
    },
    "027": {
      label: "Privacy Policy",
      value: "Privacy Policy",
      kind: "text",
    },
    "028": {
      label: "Terms of Service",
      value: "Terms of Service",
      kind: "text",
    },
    "nav-1": {
      label: "Navigation: Services",
      value: "Services",
      kind: "text",
    },
    "nav-2": {
      label: "Navigation: Software Solutions",
      value: "Software Solutions",
      kind: "text",
    },
    "nav-3": {
      label: "Navigation: Cloud Hosting",
      value: "Cloud Hosting",
      kind: "text",
    },
    "nav-4": {
      label: "Navigation: Consultancy",
      value: "Consultancy",
      kind: "text",
    },
    "nav-5": {
      label: "Navigation: Products",
      value: "Products",
      kind: "text",
    },
    "nav-6": {
      label: "Navigation: Blog",
      value: "Blog",
      kind: "text",
    },
    "nav-7": {
      label: "Navigation: About",
      value: "About",
      kind: "text",
    },
    "nav-8": {
      label: "Navigation: Careers",
      value: "Careers",
      kind: "text",
    },
    "nav-9": {
      label: "Navigation: Testimonials",
      value: "Testimonials",
      kind: "text",
    },
  },
  "chat-widget": {
    "whatsapp-number": {
      label: "WhatsApp number (include country code, e.g. +256701251233)",
      value: "+256778497448",
      kind: "text",
    },
    "001": {
      label: "Failed to send message",
      value: "Failed to send message",
      kind: "text",
    },
    "002": {
      label: "Chat with us",
      value: "Chat with us",
      kind: "text",
    },
    "003": {
      label: "Sending...",
      value: "Sending...",
      kind: "text",
    },
    "004": {
      label: "Name",
      value: "Name",
      kind: "text",
    },
    "005": {
      label: "Email",
      value: "Email",
      kind: "text",
    },
    "006": {
      label: "Type your message...",
      value: "Type your message...",
      kind: "text",
    },
  },
  seo: {
    ...seoFields,
    title: {
      label: "Default browser title",
      value: "Eminence Technology Solutions — Engineering the Future",
      kind: "text",
    },
    description: {
      label: "Default search and social description",
      value: "Eminence Technology Solutions — Engineering the Future.",
      kind: "text",
    },
  },
} as const;
