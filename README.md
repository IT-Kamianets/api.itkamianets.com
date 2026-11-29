# IT Kamianets API Framework

IT Kamianets API Framework is a set of reusable modules for building back-end APIs. It's also called API ITKP; both names mean the same thing. Any team or GitHub organization can use it.

Website: `api.itkamianets.com`

This repository is the website: the docs, the package catalog, the constructors and the APIs built on the framework. The packages themselves live in the [WebArtWork GitHub organization](https://github.com/WebArtWork), one repository each.

## Why it exists

Every API rewrites the same parts: a server, a database connection, sessions, sign-in, CRUD routes with permissions, file uploads. API ITKP keeps those parts in shared modules, so an API only adds what makes it different: its own collections, routes and rules.

## How it fits together

It's built the same way as its sister projects, the [IT Kamianets AI Framework](https://ai.itkamianets.com) and the [IT Kamianets 3D Engine](https://3d.itkamianets.com):

```text
runtime        waw                  loads config and modules
core           waw-core, waw-sem    the CLI and the server engine
modules        waw-<feature>        users, forms, translations, files, Telegram
constructors   waw-default, ...     starter repositories, one per API stack
your API       server/<module>      your own modules, config and data
```

Each layer only uses the layers above it. Today the framework is waw on Node.js, Express and MongoDB, and runs production APIs such as it.webart.work. A NestJS constructor is planned, so APIs on other stacks can follow the same conventions.

## Site development

The site is Angular 22 with SSR prerendering and Tailwind CSS v4. Ukrainian is the default language, with an English switch.

```bash
npm install
npm start          # dev server
npm run validate   # check the catalog
npm run build      # validate, generate packages.md, prerender, write the sitemap
```

Content lives in data files:

- `src/data/catalog/packages.json`, `constructors.json`, `apis.json`: the catalog
- `src/data/docs/docs.json`: the docs pages
- `src/app/feature/development/`: the Development page, a live view of the shared Web Art Work backlog in Firestore, `waw` category only
- `src/data/company/company.json`: site name and Ukrainian SEO
- `src/i18n/ua.json`: Ukrainian translations, keyed by the English text

`src/assets/packages.md` is generated from the catalog on every build, so don't edit it by hand.

The site deploys to GitHub Pages from `master` through `.github/workflows/deploy.yml`.

## License

MIT
