# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Local development

Start the backend API on `127.0.0.1:8000`, then run the frontend with `npm run dev`.
The Vite development proxy forwards `/api` requests to that backend. To use a
different backend host, set `VITE_API_PROXY_TARGET` in `.env`.

## Vercel deployment

The production build uses the deployed SIMPONI backend by default. In the
frontend Vercel project, set `VITE_API_BASE_URL` to
`https://simponi-fcpti561m-purimutia09-3784.vercel.app/api` for Production and
Preview, then redeploy. This value must include `/api`; Vite embeds it during
the build. Local development continues to use the `/api` Vite proxy.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
