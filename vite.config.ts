import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Derive Vite-injected vars from OCR_API_URL (single source of truth).
  // Frontend needs VITE_ prefix to access in browser.
  // Default to LOCAL backend for dev (cookie domain matches), Render for prod
  const isDev = mode === 'development';
  if (!isDev && !env.OCR_API_URL) {
    throw new Error('OCR_API_URL must be set for production builds (target for the /api/payment-ocr proxy).');
  }
  const apiBase = env.OCR_API_URL || (isDev ? 'http://localhost:8000' : '');
  const wsBase = apiBase.replace(/^https?:/, 'wss:');
  const routinsyncUrl =
    process.env.ROUTINSYNC_URL ||
    process.env.ROUTINSYNC_API_URL ||
    env.ROUTINSYNC_URL ||
    env.ROUTINSYNC_API_URL ||
    '';
  return {
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(apiBase),
      'import.meta.env.VITE_WS_BASE_URL': JSON.stringify(wsBase),
      'import.meta.env.VITE_ROUTINSYNC_URL': JSON.stringify(routinsyncUrl),
    },
    server: {
      host: "::",
      port: 8080,
      proxy: {
        '/api/weather': {
           target: env.WEATHER_API_URL || 'https://weather-project-k72v.com',
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api\/weather/, '')
        },
        '/api/speakbetter': {
           target: env.SPEAKBETTER_API_URL || 'https://speakbetter-lgfr.com',
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api\/speakbetter/, '')
        },
        '/api/tinyllm': {
           target: env.TINYLLM_API_URL || 'https://tinny-llm-latest.com',
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api\/tinyllm/, '')
        },
        '/api/payment-ocr': {
           target: apiBase,
           changeOrigin: true,
           credentials: true,
           // Rewrite cookie domain from backend to local dev domain
           cookieDomainRewrite: isDev ? '172.19.144.1' : undefined,
           rewrite: (path) => path.replace(/^\/api\/payment-ocr/, ''),
           ws: true  // Enable WebSocket proxying
        },
        ...(env.RENDER_CONTACT_URL
          ? {
              '/api/contact': {
                target: env.RENDER_CONTACT_URL,
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/contact/, '/contact'),
              },
            }
          : {}),
      }
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
