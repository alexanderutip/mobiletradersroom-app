import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import fs from 'fs'
import buildExampleConfigJson from './src/settings/theme_example/build_example.config.json'

interface BuildConfig {
    [key: string]: {
      [key: string]: number | string;
    };
}

const themeDir = path.resolve(__dirname, './src/settings/theme');
const themeExampleDir = path.resolve(__dirname, './src/settings/theme_example');
const themeFallbackDir = (() => {
    if (fs.existsSync(themeDir)) return themeDir;
    if (fs.existsSync(themeExampleDir)) return themeExampleDir;
    return themeExampleDir;
})();
const themeResolveDir = themeFallbackDir;

const loadBuildConfig = (): BuildConfig => {
    const themeConfigPath = path.join(themeResolveDir, 'build.config.json');
    const rootConfigPath = path.resolve(__dirname, 'build.config.json');

    if (fs.existsSync(themeConfigPath)) {
        return JSON.parse(fs.readFileSync(themeConfigPath, 'utf-8')) as BuildConfig;
    }
    if (fs.existsSync(rootConfigPath)) {
        return JSON.parse(fs.readFileSync(rootConfigPath, 'utf-8')) as BuildConfig;
    }
    return buildExampleConfigJson as BuildConfig;
};

export default defineConfig(() => {
    const buildConfig = loadBuildConfig();

    const pathMapping: Record<string, string> = {
        constants: './src/shared/lib/i18n/locales/constants',
    };

    const themeContentFallbackDir = fs.existsSync(themeExampleDir) ? themeExampleDir : themeResolveDir;
    const themeJsonFiles = ['colors', 'logo', 'menu', 'spacing', 'typography', 'widgets'] as const;
    const themeJsonAliases = themeJsonFiles.reduce<Record<string, string>>((acc, name) => {
        const file = `${name}.json`;
        const inResolve = path.join(themeResolveDir, file);
        const inExample = path.join(themeExampleDir, file);
        const targetPath = fs.existsSync(inResolve) ? inResolve : (fs.existsSync(inExample) ? inExample : inResolve);
        acc[`settings/theme/${file}`] = targetPath;
        return acc;
    }, {});

    const themeMenuIconsDir = path.join(themeResolveDir, 'icons/menu');
    const themeExampleMenuIconsDir = path.join(themeExampleDir, 'icons/menu');
    const menuIconFiles = fs.existsSync(themeExampleMenuIconsDir)
        ? fs.readdirSync(themeExampleMenuIconsDir).filter((name) => name.endsWith('.svg'))
        : [];
    const menuIconAliases = menuIconFiles.reduce<Record<string, string>>((acc, file) => {
        const inTheme = path.join(themeMenuIconsDir, file);
        const inExample = path.join(themeExampleMenuIconsDir, file);
        const targetPath = fs.existsSync(inTheme) ? inTheme : inExample;

        if (fs.existsSync(targetPath)) {
            acc[`@icons/menu/${file}`] = targetPath;
        }

        return acc;
    }, {});

    const alias: Record<string, string> = {
        ...themeJsonAliases,
        ...menuIconAliases,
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
        '@icons/menu': path.join(themeResolveDir, 'icons/menu'),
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

  const copyThemeLogoPlugin = {
    name: 'copy-theme-logo',
    buildStart() {
      const logoDir = path.join(themeResolveDir, 'logo');
      const publicLogoDir = path.resolve(__dirname, 'public/theme/logo');
      if (fs.existsSync(logoDir)) {
        if (!fs.existsSync(publicLogoDir)) {
          fs.mkdirSync(publicLogoDir, { recursive: true });
        }
        fs.readdirSync(logoDir).forEach((file) => {
          fs.copyFileSync(path.join(logoDir, file), path.join(publicLogoDir, file));
        });
      }
    },
  };

  return {
    plugins: [
      copyThemeLogoPlugin,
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
