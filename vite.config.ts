import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import fs from 'fs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  const requestedFolder = env.VITE_LOCALES_FOLDER || process.env.VITE_LOCALES_FOLDER || 'locales';
  
  const i18nPath = path.resolve(__dirname, './src/shared/lib/i18n');
  const requestedPath = path.join(i18nPath, requestedFolder);
  const defaultPath = path.join(i18nPath, 'locales');
  
  let LOCALES_FOLDER = requestedFolder;
  
  if (!fs.existsSync(requestedPath) || !fs.statSync(requestedPath).isDirectory()) {
    if (fs.existsSync(defaultPath) && fs.statSync(defaultPath).isDirectory()) {
      console.warn(`⚠️  Папка "${requestedFolder}" не найдена, используется дефолтная "locales"`);
      LOCALES_FOLDER = 'locales';
    } else {
      console.error(`❌ Папка "${requestedFolder}" не найдена, и дефолтная "locales" тоже отсутствует!`);
    }
  }

  return {
    plugins: [
      react(),
      svgr({
        svgrOptions: {
          svgoConfig: {
            plugins: [
              {
                name: 'preset-default',
                params: {
                  overrides: {
                    cleanupIds: false
                  }
                }
              }
            ]
          }
        }
      })
    ],
    resolve: {
      alias: {
        'app': path.resolve(__dirname, './src/app'),
        'pages': path.resolve(__dirname, './src/pages'),
        'widgets': path.resolve(__dirname, './src/widgets'),
        'features': path.resolve(__dirname, './src/features'),
        'entities': path.resolve(__dirname, './src/entities'),
        'shared': path.resolve(__dirname, './src/shared'),
        'assets': path.resolve(__dirname, './src/assets'),
        'settings': path.resolve(__dirname, './src/settings'),
        '@locales': path.resolve(__dirname, `./src/shared/lib/i18n/${LOCALES_FOLDER}`),
      },
    },
    server: {
      port: 3000
    },
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name || ''
            
            if (/\.(woff|woff2|ttf|otf|eot)$/i.test(name)) {
              return 'fonts/[name][extname]'
            }
            
            if (/\.(png|jpg|jpeg|gif|ico)$/i.test(name)) {
              return 'images/[name]-[hash:7][extname]'
            }
            
            return 'assets/[name]-[hash][extname]'
          }
        }
      }
    }
  }
})
