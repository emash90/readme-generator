import { Module } from '@nestjs/common';
import { GithubModule } from '../github/github.module';
import { AnalyzerService } from './analyzer.service';
import { AnalyzerController } from './analyzer.controller';
import { LanguageDetector } from './detectors/language.detector';
import { FrameworkDetector } from './detectors/framework.detector';
import { PackageManagerDetector } from './detectors/package-manager.detector';
import { PackageJsonParser } from './parsers/package-json.parser';

@Module({
  imports: [GithubModule],
  controllers: [AnalyzerController],
  providers: [
    AnalyzerService,
    LanguageDetector,
    FrameworkDetector,
    PackageManagerDetector,
    PackageJsonParser,
  ],
  exports: [AnalyzerService],
})
export class AnalyzerModule {}