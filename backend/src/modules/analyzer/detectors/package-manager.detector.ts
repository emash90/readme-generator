import { Injectable } from '@nestjs/common';

@Injectable()
export class PackageManagerDetector {
  private readonly packageManagers = [
    {
      name: 'npm',
      configFile: 'package.json',
      lockFile: 'package-lock.json',
      priority: 1,
    },
    {
      name: 'yarn',
      configFile: 'package.json',
      lockFile: 'yarn.lock',
      priority: 2,
    },
    {
      name: 'pnpm',
      configFile: 'package.json',
      lockFile: 'pnpm-lock.yaml',
      priority: 3,
    },
    {
      name: 'pip',
      configFile: 'requirements.txt',
      lockFile: 'requirements.lock',
      priority: 1,
    },
    {
      name: 'pipenv',
      configFile: 'Pipfile',
      lockFile: 'Pipfile.lock',
      priority: 2,
    },
    {
      name: 'poetry',
      configFile: 'pyproject.toml',
      lockFile: 'poetry.lock',
      priority: 3,
    },
    {
      name: 'gem',
      configFile: 'Gemfile',
      lockFile: 'Gemfile.lock',
      priority: 1,
    },
    {
      name: 'cargo',
      configFile: 'Cargo.toml',
      lockFile: 'Cargo.lock',
      priority: 1,
    },
    {
      name: 'composer',
      configFile: 'composer.json',
      lockFile: 'composer.lock',
      priority: 1,
    },
    {
      name: 'go-mod',
      configFile: 'go.mod',
      lockFile: 'go.sum',
      priority: 1,
    },
  ];

  async detect(contents: any[]): Promise<any> {
    const fileNames = contents.map(file => file.name);
    const detectedManagers = [];
    
    for (const manager of this.packageManagers) {
      const hasConfigFile = fileNames.includes(manager.configFile);
      const hasLockFile = fileNames.includes(manager.lockFile);
      
      if (hasConfigFile) {
        detectedManagers.push({
          ...manager,
          hasLockFile,
          score: manager.priority + (hasLockFile ? 1 : 0),
        });
      }
    }
    
    // Return the highest priority package manager
    if (detectedManagers.length > 0) {
      const primary = detectedManagers.sort((a, b) => b.score - a.score)[0];
      return {
        name: primary.name,
        configFile: primary.configFile,
        lockFile: primary.hasLockFile ? primary.lockFile : null,
      };
    }
    
    return null;
  }
}