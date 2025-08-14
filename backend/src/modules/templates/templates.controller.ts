import { Controller, Get, Param } from '@nestjs/common';
import { TemplatesService } from './templates.service';

@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Get()
  async listTemplates() {
    const templates = await this.templatesService.listTemplates();
    return {
      templates: templates.map(name => ({
        name,
        info: this.templatesService.getTemplateInfo(name),
      })),
    };
  }

  @Get(':name')
  async getTemplate(@Param('name') name: string) {
    const template = await this.templatesService.getTemplate(name);
    const info = await this.templatesService.getTemplateInfo(name);
    
    return {
      name,
      template,
      info,
    };
  }

  @Get(':name/info')
  async getTemplateInfo(@Param('name') name: string) {
    return this.templatesService.getTemplateInfo(name);
  }
}