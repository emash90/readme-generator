import { IsString, IsUrl, IsOptional } from 'class-validator';

export class AnalyzeRepositoryDto {
  @IsString()
  @IsUrl()
  repositoryUrl: string;

  @IsOptional()
  @IsString()
  branch?: string = 'main';
}

export class GithubRepositoryDto {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  clone_url: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  updated_at: string;
  license: {
    name: string;
    spdx_id: string;
  };
}