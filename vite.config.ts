import { defineConfig, type Connect } from 'vite'
import react from '@vitejs/plugin-react'

// Match the directory redirect used by static servers for /menu-v2.
const menuRedirect: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url?.split('?')[0] !== '/menu-v2') return next()
  res.writeHead(302, { Location: req.url.replace('/menu-v2', '/menu-v2/') })
  res.end()
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'menu-v2-redirect',
      configureServer(server) {
        server.middlewares.use(menuRedirect)
      },
      configurePreviewServer(server) {
        server.middlewares.use(menuRedirect)
      },
    },
  ],
  build: {
    rollupOptions: {
      input: ['index.html', 'menu-v2/index.html'],
    },
  },
})
