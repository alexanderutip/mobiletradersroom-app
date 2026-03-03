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

    const themeExampleJsonFiles = fs.existsSync(themeExampleDir)
        ? fs.readdirSync(themeExampleDir)
            .filter((name) => name.endsWith('.json') && !/^build(_example)?\.config\.json$/.test(name))
        : [];
    const themeJsonAliases = themeExampleJsonFiles.reduce<Record<string, string>>((acc, file) => {
        const inResolve = path.join(themeResolveDir, file);
        const inExample = path.join(themeExampleDir, file);
        const targetPath = fs.existsSync(inResolve) ? inResolve : (fs.existsSync(inExample) ? inExample : inResolve);
        acc[`settings/theme/${file}`] = targetPath;
        return acc;
    }, {});

    const themeMenuIconsDir = path.join(themeDir, 'icons/menu');
    const themeExampleMenuIconsDir = path.join(themeExampleDir, 'icons/menu');
    const requiredMenuIconFiles = fs.existsSync(themeExampleMenuIconsDir)
        ? fs.readdirSync(themeExampleMenuIconsDir).filter((name) => name.endsWith('.svg'))
        : [];
    const themeHasAllIcons = requiredMenuIconFiles.length > 0 && requiredMenuIconFiles.every((file) =>
        fs.existsSync(path.join(themeMenuIconsDir, file))
    );
    const effectiveIconsDir = themeHasAllIcons ? themeMenuIconsDir : themeExampleMenuIconsDir;

    const alias: Record<string, string> = {
        ...themeJsonAliases,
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
        '@icons/menu': effectiveIconsDir,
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

  const themeLogoDir = path.join(themeDir, 'logo');
  const exampleLogoDir = path.join(themeExampleDir, 'logo');
  const effectiveLogoDir = fs.existsSync(themeLogoDir) && fs.readdirSync(themeLogoDir).length > 0
    ? themeLogoDir
    : (fs.existsSync(exampleLogoDir) ? exampleLogoDir : themeLogoDir);

  const copyThemeLogoPlugin = {
    name: 'copy-theme-logo',
    buildStart() {
      const publicLogoDir = path.resolve(__dirname, 'public/theme/logo');
      if (fs.existsSync(effectiveLogoDir)) {
        if (!fs.existsSync(publicLogoDir)) {
          fs.mkdirSync(publicLogoDir, { recursive: true });
        }
        fs.readdirSync(effectiveLogoDir).forEach((file) => {
          fs.copyFileSync(path.join(effectiveLogoDir, file), path.join(publicLogoDir, file));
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
