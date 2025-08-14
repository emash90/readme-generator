import { Controller, Post, Body } from '@nestjs/common';
import { ReadmeService } from './readme.service';
import { GenerateReadmeDto } from './dto/generate-readme.dto';

@Controller('readme')
export class ReadmeController {
  constructor(private readonly readmeService: ReadmeService) {}

  @Post('generate')
  async generateReadme(@Body() generateDto: GenerateReadmeDto) {
    return this.readmeService.generateReadme(
      generateDto.repositoryUrl,
      generateDto.template,
      generateDto.options,
    );
  }
}