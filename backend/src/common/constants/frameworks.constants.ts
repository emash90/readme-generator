export const FRAMEWORKS = {
  frontend: {
    react: {
      dependencies: ['react', 'react-dom'],
      files: ['src/App.jsx', 'src/App.tsx', 'public/index.html'],
      config: ['webpack.config.js', 'craco.config.js'],
    },
    vue: {
      dependencies: ['vue'],
      files: ['src/App.vue', 'src/main.js'],
      config: ['vue.config.js', 'vite.config.js'],
    },
    angular: {
      dependencies: ['@angular/core', '@angular/cli'],
      files: ['src/app/app.module.ts', 'src/app/app.component.ts'],
      config: ['angular.json', 'ng-package.json'],
    },
    svelte: {
      dependencies: ['svelte'],
      files: ['src/App.svelte', 'src/main.js'],
      config: ['svelte.config.js', 'rollup.config.js'],
    },
  },
  
  backend: {
    express: {
      dependencies: ['express'],
      files: ['server.js', 'app.js', 'index.js'],
      config: [],
    },
    nestjs: {
      dependencies: ['@nestjs/core', '@nestjs/common'],
      files: ['src/main.ts', 'src/app.module.ts'],
      config: ['nest-cli.json'],
    },
    fastify: {
      dependencies: ['fastify'],
      files: ['server.js', 'app.js'],
      config: [],
    },
    koa: {
      dependencies: ['koa'],
      files: ['app.js', 'server.js'],
      config: [],
    },
  },
  
  fullstack: {
    nextjs: {
      dependencies: ['next'],
      files: ['pages/_app.js', 'pages/index.js'],
      config: ['next.config.js'],
    },
    nuxt: {
      dependencies: ['nuxt'],
      files: ['pages/index.vue', 'nuxt.config.js'],
      config: ['nuxt.config.js'],
    },
    gatsby: {
      dependencies: ['gatsby'],
      files: ['gatsby-config.js', 'src/pages/index.js'],
      config: ['gatsby-config.js'],
    },
  },
  
  mobile: {
    'react-native': {
      dependencies: ['react-native'],
      files: ['App.js', 'App.tsx', 'index.js'],
      config: ['metro.config.js'],
    },
    expo: {
      dependencies: ['expo'],
      files: ['App.js', 'app.json'],
      config: ['app.json', 'expo.json'],
    },
    flutter: {
      dependencies: [],
      files: ['pubspec.yaml', 'lib/main.dart'],
      config: ['pubspec.yaml'],
    },
  },
};