import { IsString, IsUrl } from 'class-validator';

export class AnalyzeRepositoryDto {
  @IsString()
  @IsUrl()
  repositoryUrl: string;
}

export class LanguageAnalysisDto {
  name: string;
  confidence: number;
  files: string[];
}

export class FrameworkAnalysisDto {
  name: string;
  version?: string;
  confidence: number;
  category: string;
}

export class PackageManagerDto {
  name: string;
  configFile: string;
  lockFile?: string;
}

export class AnalysisResultDto {
  repository: {
    name: string;
    description: string;
    url: string;
    language: string;
    license: any;
    stars: number;
    forks: number;
  };
  analysis: {
    languages: LanguageAnalysisDto[];
    frameworks: FrameworkAnalysisDto[];
    packageManager: PackageManagerDto;
    packageInfo: Record<string, any>;
  };
  timestamp: string;
}