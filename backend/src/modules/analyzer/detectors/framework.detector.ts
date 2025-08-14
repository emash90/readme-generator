import { Injectable } from '@nestjs/common';

@Injectable()
export class FrameworkDetector {
  private readonly frameworkPatterns = {
    react: {
      dependencies: ['react', 'react-dom'],
      files: ['src/App.jsx', 'src/App.tsx', 'public/index.html'],
      category: 'frontend',
    },
    vue: {
      dependencies: ['vue'],
      files: ['src/App.vue', 'vue.config.js'],
      category: 'frontend',
    },
    angular: {
      dependencies: ['@angular/core', '@angular/cli'],
      files: ['angular.json', 'src/app/app.module.ts'],
      category: 'frontend',
    },
    svelte: {
      dependencies: ['svelte'],
      files: ['src/App.svelte', 'svelte.config.js'],
      category: 'frontend',
    },
    nextjs: {
      dependencies: ['next'],
      files: ['next.config.js', 'pages/_app.js'],
      category: 'fullstack',
    },
    nuxt: {
      dependencies: ['nuxt'],
      files: ['nuxt.config.js', 'pages/index.vue'],
      category: 'fullstack',
    },
    express: {
      dependencies: ['express'],
      files: ['server.js', 'app.js'],
      category: 'backend',
    },
    nestjs: {
      dependencies: ['@nestjs/core', '@nestjs/common'],
      files: ['nest-cli.json', 'src/main.ts'],
      category: 'backend',
    },
    fastify: {
      dependencies: ['fastify'],
      files: [],
      category: 'backend',
    },
    django: {
      dependencies: ['django'],
      files: ['manage.py', 'settings.py'],
      category: 'backend',
    },
    flask: {
      dependencies: ['flask'],
      files: ['app.py', 'wsgi.py'],
      category: 'backend',
    },
    rails: {
      dependencies: ['rails'],
      files: ['Gemfile', 'config/application.rb'],
      category: 'backend',
    },
  };

  async detect(contents: any[], packageInfo: Record<string, any>): Promise<any[]> {
    const detectedFrameworks = [];
    const fileNames = contents.map(file => file.name);
    
    for (const [frameworkName, pattern] of Object.entries(this.frameworkPatterns)) {
      let confidence = 0;
      let version = null;
      
      // Check dependencies
      if (packageInfo['package.json']) {
        const pkg = packageInfo['package.json'];
        const allDeps = { 
          ...pkg.dependencies, 
          ...pkg.devDependencies, 
          ...pkg.peerDependencies 
        };
        
        const dependencyMatches = pattern.dependencies.filter(dep => 
          Object.keys(allDeps).includes(dep)
        );
        
        if (dependencyMatches.length > 0) {
          confidence += (dependencyMatches.length / pattern.dependencies.length) * 0.8;
          version = allDeps[pattern.dependencies[0]] || null;
        }
      }
      
      // Check characteristic files
      const fileMatches = pattern.files.filter(file => fileNames.includes(file));
      if (fileMatches.length > 0) {
        confidence += (fileMatches.length / pattern.files.length) * 0.6;
      }
      
      if (confidence > 0.3) {
        detectedFrameworks.push({
          name: frameworkName,
          version: version ? version.replace(/[^\d.]/g, '') : null,
          confidence,
          category: pattern.category,
        });
      }
    }
    
    return detectedFrameworks.sort((a, b) => b.confidence - a.confidence);
  }
}