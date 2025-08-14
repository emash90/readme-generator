import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class GithubService {
  private readonly githubApiUrl = 'https://api.github.com';

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private getAuthHeaders() {
    const token = this.configService.get<string>('GITHUB_TOKEN');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async getRepository(owner: string, repo: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.githubApiUrl}/repos/${owner}/${repo}`,
          { headers: this.getAuthHeaders() },
        ),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        `Failed to fetch repository: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getRepositoryContents(owner: string, repo: string, path = '') {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.githubApiUrl}/repos/${owner}/${repo}/contents/${path}`,
          { headers: this.getAuthHeaders() },
        ),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        `Failed to fetch repository contents: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getFileContent(owner: string, repo: string, path: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.githubApiUrl}/repos/${owner}/${repo}/contents/${path}`,
          { headers: this.getAuthHeaders() },
        ),
      );
      
      if (response.data.type === 'file') {
        return Buffer.from(response.data.content, 'base64').toString('utf8');
      }
      
      throw new Error('Path is not a file');
    } catch (error) {
      throw new HttpException(
        `Failed to fetch file content: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  parseRepositoryUrl(url: string): { owner: string; repo: string } {
    const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) {
      throw new HttpException('Invalid GitHub repository URL', HttpStatus.BAD_REQUEST);
    }
    
    return {
      owner: match[1],
      repo: match[2].replace(/\.git$/, ''),
    };
  }
}