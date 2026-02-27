import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import fs from 'fs'
import buildConfigJson from './build.config.json'
import buildExampleConfigJson from './build_example.config.json'

interface BuildConfig {
    [key: string]: {
      [key: string]: number | string;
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

    const pathMapping: Record<string, string> = {
        constants: './src/shared/lib/i18n/locales/constants',
        icons: './src/shared/ui/icons',
    };

    const themeDir = path.resolve(__dirname, './src/settings/theme');
    const themeExampleDir = path.resolve(__dirname, './src/settings/theme_example');
    const themeHasSpacing = fs.existsSync(path.join(themeDir, 'spacing.json'));
    const themeHasTypography = fs.existsSync(path.join(themeDir, 'typography.json'));
    const themeResolveDir = fs.existsSync(themeDir) ? themeDir : themeExampleDir;

    const alias: Record<string, string> = {
        ...(themeResolveDir === themeDir && !themeHasSpacing
            ? { 'settings/theme/spacing.json': path.join(themeExampleDir, 'spacing.json') }
            : {}),
        ...(themeResolveDir === themeDir && !themeHasTypography
            ? { 'settings/theme/typography.json': path.join(themeExampleDir, 'typography.json') }
            : {}),
        'app': path.resolve(__dirname, './src/app'),
        'pages': path.resolve(__dirname, './src/pages'),
        'widgets': path.resolve(__dirname, './src/widgets'),
        'features': path.resolve(__dirname, './src/features'),
        'entities': path.resolve(__dirname, './src/entities'),
        'shared': path.resolve(__dirname, './src/shared'),
        'assets': path.resolve(__dirname, './src/assets'),
        'settings': path.resolve(__dirname, './src/settings'),
        'settings/theme': themeResolveDir,
        '@locales': path.resolve(__dirname, `./src/shared/lib/i18n/locales`),
    };

    Object.entries(buildConfig).forEach(([type, items]) => {
        if (items && typeof items === 'object' && !Array.isArray(items)) {
            const basePath = pathMapping[type];

            if (basePath) {
                Object.entries(items).forEach(([key, value]) => {
                    const folderName = typeof value === 'string' ? value : `variant${value}`;
                    alias[`@${type}/${key}`] = path.resolve(__dirname, `${basePath}/${key}/${folderName}`);
                });
            }
        }
    });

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
      alias,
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
