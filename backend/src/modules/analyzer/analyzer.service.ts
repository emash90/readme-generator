import { Injectable } from '@nestjs/common';
import { GithubService } from '../github/github.service';
import { LanguageDetector } from './detectors/language.detector';
import { FrameworkDetector } from './detectors/framework.detector';
import { PackageManagerDetector } from './detectors/package-manager.detector';
import { PackageJsonParser } from './parsers/package-json.parser';

@Injectable()
export class AnalyzerService {
  constructor(
    private readonly githubService: GithubService,
    private readonly languageDetector: LanguageDetector,
    private readonly frameworkDetector: FrameworkDetector,
    private readonly packageManagerDetector: PackageManagerDetector,
    private readonly packageJsonParser: PackageJsonParser,
  ) {}

  async analyzeRepository(repositoryUrl: string) {
    const { owner, repo } = this.githubService.parseRepositoryUrl(repositoryUrl);
    
    // Get repository metadata
    const repository = await this.githubService.getRepository(owner, repo);
    const contents = await this.githubService.getRepositoryContents(owner, repo);
    
    // Detect languages
    const languages = await this.languageDetector.detect(contents);
    
    // Detect package manager
    const packageManager = await this.packageManagerDetector.detect(contents);
    
    // Parse package files
    const packageInfo = await this.parsePackageFiles(owner, repo, contents);
    
    // Detect frameworks
    const frameworks = await this.frameworkDetector.detect(contents, packageInfo);
    
    return {
      repository: {
        name: repository.name,
        description: repository.description,
        url: repository.html_url,
        language: repository.language,
        license: repository.license,
        stars: repository.stargazers_count,
        forks: repository.forks_count,
      },
      analysis: {
        languages,
        frameworks,
        packageManager,
        packageInfo,
      },
      timestamp: new Date().toISOString(),
    };
  }

  private async parsePackageFiles(owner: string, repo: string, contents: any[]) {
    const packageFiles = contents.filter(file => 
      ['package.json', 'requirements.txt', 'Gemfile', 'Cargo.toml', 'composer.json', 'go.mod']
        .includes(file.name)
    );
    
    const parsedFiles = {};
    
    for (const file of packageFiles) {
      try {
        const content = await this.githubService.getFileContent(owner, repo, file.name);
        
        if (file.name === 'package.json') {
          parsedFiles['package.json'] = await this.packageJsonParser.parse(content);
        }
        // Add other parsers here as needed
      } catch (error) {
        console.error(`Failed to parse ${file.name}:`, error.message);
      }
    }
    
    return parsedFiles;
  }
}