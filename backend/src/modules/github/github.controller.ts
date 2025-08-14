import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { GithubService } from './github.service';
import { AnalyzeRepositoryDto } from './dto/github-repo.dto';

@Controller('github')
export class GithubController {
  constructor(private readonly githubService: GithubService) {}

  @Post('analyze')
  async analyzeRepository(@Body() analyzeDto: AnalyzeRepositoryDto) {
    const { owner, repo } = this.githubService.parseRepositoryUrl(analyzeDto.repositoryUrl);
    
    const repository = await this.githubService.getRepository(owner, repo);
    const contents = await this.githubService.getRepositoryContents(owner, repo);
    
    return {
      repository,
      contents,
      owner,
      repo,
    };
  }

  @Get('repo/:owner/:repo')
  async getRepository(@Param('owner') owner: string, @Param('repo') repo: string) {
    return this.githubService.getRepository(owner, repo);
  }

  @Get('repo/:owner/:repo/contents/*')
  async getRepositoryContents(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
    @Param() params: any,
  ) {
    const path = params[0] || '';
    return this.githubService.getRepositoryContents(owner, repo, path);
  }
}