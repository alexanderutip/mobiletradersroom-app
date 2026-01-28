import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import fs from 'fs'
import buildConfigJson from './build.config.json'
import buildExampleConfigJson from './build_example.config.json'

interface BuildConfig {
    constants: {
      [key: string]: number;
    };
    icons?: {
      [key: string]: number;
    };
}

const loadBuildConfig = (): BuildConfig => {
    const configPath = path.resolve(__dirname, 'build.config.json');
    
    if (fs.existsSync(configPath)) {
        return buildConfigJson as BuildConfig;
    }

    return buildExampleConfigJson as BuildConfig;
};

export default defineConfig(() => {
    const buildConfig = loadBuildConfig();

    const getVariantFolder = (key: string): string => {
        const variantNumber = buildConfig.constants[key] || 1;
        return `variant${variantNumber}`;
    };

    const menuFolder = getVariantFolder('menu');
    const authFolder = getVariantFolder('auth');
    const accountsFolder = getVariantFolder('accounts');
    
    const getIconsVariantFolder = (key: string): string => {
        const variantNumber = buildConfig.icons?.[key] || 1;
        return `variant${variantNumber}`;
    };
    
    const menuIconsFolder = getIconsVariantFolder('menu');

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
        '@icons/menu': path.resolve(__dirname, `./src/shared/ui/icons/menu/${menuIconsFolder}`),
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
