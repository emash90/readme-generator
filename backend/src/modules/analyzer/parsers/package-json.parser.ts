import { Injectable } from '@nestjs/common';

@Injectable()
export class PackageJsonParser {
  async parse(content: string): Promise<any> {
    try {
      const packageJson = JSON.parse(content);
      
      return {
        name: packageJson.name,
        version: packageJson.version,
        description: packageJson.description,
        main: packageJson.main,
        scripts: packageJson.scripts || {},
        dependencies: packageJson.dependencies || {},
        devDependencies: packageJson.devDependencies || {},
        peerDependencies: packageJson.peerDependencies || {},
        engines: packageJson.engines || {},
        keywords: packageJson.keywords || [],
        author: packageJson.author,
        license: packageJson.license,
        repository: packageJson.repository,
        homepage: packageJson.homepage,
        bugs: packageJson.bugs,
      };
    } catch (error) {
      throw new Error(`Failed to parse package.json: ${error.message}`);
    }
  }
}