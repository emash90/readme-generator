import { Injectable } from '@nestjs/common';
import { AnalyzerService } from '../analyzer/analyzer.service';
import { TemplatesService } from '../templates/templates.service';
import { GeneratorService } from './generator.service';

@Injectable()
export class ReadmeService {
  constructor(
    private readonly analyzerService: AnalyzerService,
    private readonly templatesService: TemplatesService,
    private readonly generatorService: GeneratorService,
  ) {}

  async generateReadme(repositoryUrl: string, templateName = 'default', options: any = {}) {
    // Analyze the repository
    const analysisResult = await this.analyzerService.analyzeRepository(repositoryUrl);
    
    // Get the template
    const template = await this.templatesService.getTemplate(templateName);
    
    // Generate README content
    const readmeContent = await this.generatorService.generate(
      template,
      analysisResult,
      options,
    );
    
    return {
      content: readmeContent,
      analysis: analysisResult,
      template: templateName,
      generatedAt: new Date().toISOString(),
    };
  }
}