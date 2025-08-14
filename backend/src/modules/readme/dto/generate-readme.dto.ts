import { IsString, IsUrl, IsOptional, IsObject } from 'class-validator';

export class GenerateReadmeDto {
  @IsString()
  @IsUrl()
  repositoryUrl: string;

  @IsOptional()
  @IsString()
  template?: string = 'default';

  @IsOptional()
  @IsObject()
  options?: {
    includeInstallation?: boolean;
    includeUsage?: boolean;
    includeApiDocs?: boolean;
    includeBadges?: boolean;
    includeContributing?: boolean;
    includeLicense?: boolean;
  } = {};
}