import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { GithubModule } from './modules/github/github.module';
import { AnalyzerModule } from './modules/analyzer/analyzer.module';
import { ReadmeModule } from './modules/readme/readme.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { HealthController } from './health.controller';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

@Module({
  imports: [
    // Global configuration module
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    // Feature modules
    GithubModule,
    AnalyzerModule,
    ReadmeModule,
    TemplatesModule,
  ],
  controllers: [HealthController],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}