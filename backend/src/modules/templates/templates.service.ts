import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';

@Injectable()
export class TemplatesService {
  private readonly templatesPath = join(process.cwd(), 'dist/modules/templates/handlebars');

  async getTemplate(templateName: string): Promise<string> {
    try {
      const templatePath = join(this.templatesPath, `${templateName}.hbs`);
      return await fs.readFile(templatePath, 'utf8');
    } catch (error) {
      // Fallback to default template
      if (templateName !== 'default') {
        return this.getTemplate('default');
      }
      throw new Error(`Template '${templateName}' not found: ${error.message}`);
    }
  }

  async listTemplates(): Promise<string[]> {
    try {
      const files = await fs.readdir(this.templatesPath);
      return files
        .filter(file => file.endsWith('.hbs'))
        .map(file => file.replace('.hbs', ''));
    } catch (error) {
      return ['default'];
    }
  }

  async getTemplateInfo(templateName: string): Promise<any> {
    const templates = {
      default: {
        name: 'Default',
        description: 'A comprehensive README template suitable for most projects',
        features: ['Project description', 'Installation', 'Usage', 'Contributing', 'License'],
      },
      minimal: {
        name: 'Minimal',
        description: 'A simple, clean template with essential sections only',
        features: ['Project description', 'Installation', 'Usage'],
      },
      detailed: {
        name: 'Detailed',
        description: 'An extensive template with all possible sections',
        features: ['Full project documentation', 'API documentation', 'Contributing guidelines', 'Changelog'],
      },
      api: {
        name: 'API',
        description: 'Specialized template for API projects',
        features: ['API documentation', 'Endpoints', 'Authentication', 'Examples'],
      },
      library: {
        name: 'Library',
        description: 'Template optimized for libraries and packages',
        features: ['Installation', 'API reference', 'Examples', 'Testing'],
      },
      cli: {
        name: 'CLI Tool',
        description: 'Template for command-line interface tools',
        features: ['Installation', 'Usage examples', 'Commands', 'Options'],
      },
    };

    return templates[templateName] || templates.default;
  }
}