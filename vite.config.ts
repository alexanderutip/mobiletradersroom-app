import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import fs from 'fs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const menuFolder = env.VITE_MENU_FOLDER || '1';
  const authFolder = env.VITE_AUTH_FOLDER || '1';
  const accountsFolder = env.VITE_ACCOUNTS_FOLDER || '1';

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
        '@locales': path.resolve(__dirname, `./src/shared/lib/i18n/locales`),
        '@constants/menu': path.resolve(__dirname, `./src/shared/lib/i18n/locales/constants/menu/${menuFolder}`),
        '@constants/auth': path.resolve(__dirname, `./src/shared/lib/i18n/locales/constants/auth/${authFolder}`),
        '@constants/accounts': path.resolve(__dirname, `./src/shared/lib/i18n/locales/constants/accounts/${accountsFolder}`),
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
