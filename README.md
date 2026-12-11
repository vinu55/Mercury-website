# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Canonical URLs

On the production Nginx host, install [the redirect snippet](deploy/nginx/canonical-redirects.conf)
and include it in the public port 80 and TLS-terminating port 443 server blocks that
serve both Mercury domains. Place the include before any existing server-level
redirects and keep the current TLS, static file, and Nitro proxy configuration.
Run `nginx -t` before reloading Nginx. Both domains need valid TLS coverage for
HTTPS requests to the apex domain to reach the redirect.

Apply host and HTTPS redirects at the public edge. If a load balancer or CDN
terminates TLS before Nginx, configure the HTTPS upgrade there and omit the
`$scheme = http` redirect from the upstream Nginx server block. The upstream
connection can be HTTP for an already-secure browser request. When Nginx
terminates TLS, have it overwrite incoming forwarded headers before proxying
to Nitro:

```nginx
proxy_set_header Host $host;
proxy_set_header X-Forwarded-Host $host;
proxy_set_header X-Forwarded-Proto $scheme;
```

Netlify deployments use the equivalent rules in `netlify.toml`.

Update the corresponding `lastmod` in `public/sitemap.xml` when a page changes
substantially. Add new indexable pages using their canonical HTTPS URL.
