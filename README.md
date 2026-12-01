# KofiCo Estate

Direct cash home buyer website for Brooklyn and Queens.

Phone: (347) 709-3390
Email: offers@koficoestate.com

## Run locally

```bash
npm install
npm run dev
```

The offer form is set up for Netlify Forms. A static copy of the fields is in `public/netlify-forms.html`. Submissions post to that file so they are not swallowed by the server function.

## Deploy to Netlify

`netlify.toml` overrides the site's UI build settings:

- Build command: `npm run build`
- Publish directory: `dist`

Leave the functions directory as `netlify/functions` and Node as 24. The server is one file, `.netlify/v1/functions/server.mjs`, generated during the build. `DATABASE_URL` is optional; without it, the migrate step skips.
