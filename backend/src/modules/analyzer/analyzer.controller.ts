import { Controller, Post, Body } from '@nestjs/common';
import { AnalyzerService } from './analyzer.service';
import { AnalyzeRepositoryDto } from './dto/analysis-result.dto';

@Controller('analyzer')
export class AnalyzerController {
  constructor(private readonly analyzerService: AnalyzerService) {}

  @Post('analyze')
  async analyzeRepository(@Body() analyzeDto: AnalyzeRepositoryDto) {
    return this.analyzerService.analyzeRepository(analyzeDto.repositoryUrl);
  }
}