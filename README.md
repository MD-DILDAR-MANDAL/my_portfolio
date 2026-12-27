[![Netlify Status](https://api.netlify.com/api/v1/badges/65dc3452-df88-4f7e-872f-779e2ffdb0b1/deploy-status)](https://app.netlify.com/sites/mddildarmandal/deploys)

# Md Dildar Mandal — Portfolio

🔗 [Website Link](https://mddildarmandal.netlify.app)

## Structure

Zero-build static site powered by a shared CSS design system and a single data file:

```text
├── index.html          # Main portfolio page
├── css/styles.css      # Shared design tokens, light/dark themes, and layout
├── js/
│   ├── data.js         # Single source of truth for all content
│   ├── components.js   # Shared header, footer, theme toggle, toast, lightbox
│   └── app.js          # Renders index.html and handles filtering/interactions
└── assets/
    ├── img/            # Profile photo
    └── <project>/      # Project screenshots & PDF reports
```

## Updating Content

Edit [`js/data.js`](js/data.js) to add or update:

- **Profile & social links** (`profile`)
- **Work experience** (`experience`)
- **Skills** (`skills`)
- **Projects** (`projects`)
- **Volunteering & events** (`volunteering`, `events`)

No HTML edits or build step required.
