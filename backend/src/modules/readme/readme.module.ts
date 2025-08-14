import { Module } from '@nestjs/common';
import { AnalyzerModule } from '../analyzer/analyzer.module';
import { TemplatesModule } from '../templates/templates.module';
import { ReadmeService } from './readme.service';
import { ReadmeController } from './readme.controller';
import { GeneratorService } from './generator.service';

@Module({
  imports: [AnalyzerModule, TemplatesModule],
  controllers: [ReadmeController],
  providers: [ReadmeService, GeneratorService],
  exports: [ReadmeService],
})
export class ReadmeModule {}