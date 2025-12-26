import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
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
    },
  },
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || ''
          
          // Шрифты: ./fonts/[name].[ext]
          if (/\.(woff|woff2|ttf|otf|eot)$/i.test(name)) {
            return 'fonts/[name][extname]'
          }
          
          // Изображения: ./images/[name]-[hash:7].[ext]
          if (/\.(png|jpg|jpeg|gif|ico)$/i.test(name)) {
            return 'images/[name]-[hash:7][extname]'
          }
          
          // Остальные ассеты
          return 'assets/[name]-[hash][extname]'
        }
      }
    }
  }
})
