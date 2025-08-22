# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Connecting to the Django backend

This frontend expects a backend API (Django) running, by default, at http://127.0.0.1:8000.

- During development Vite proxies requests starting with `/api` to the backend (see `vite.config.js`).
- You can change the explicit backend base URL via the `VITE_API_URL` variable in `.env`.
- Use the helper `src/utils/api.js` which exposes `apiFetch(path, options)` and `buildUrl(path)` to make requests.

Examples:

- fetch('/api/jobs') // works with Vite proxy in dev
- apiFetch('/api/auth/login', { method: 'POST', body: { username, password } })
