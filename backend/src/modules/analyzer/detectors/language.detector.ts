import { Injectable } from '@nestjs/common';

@Injectable()
export class LanguageDetector {
  private readonly languageExtensions = {
    javascript: ['.js', '.jsx', '.mjs'],
    typescript: ['.ts', '.tsx'],
    python: ['.py', '.pyx', '.pyi'],
    java: ['.java'],
    csharp: ['.cs'],
    cpp: ['.cpp', '.cc', '.cxx', '.c++'],
    c: ['.c', '.h'],
    go: ['.go'],
    rust: ['.rs'],
    php: ['.php'],
    ruby: ['.rb'],
    kotlin: ['.kt', '.kts'],
    swift: ['.swift'],
    dart: ['.dart'],
    scala: ['.scala'],
    shell: ['.sh', '.bash', '.zsh'],
  };

  async detect(contents: any[]): Promise<any[]> {
    const languageStats = {};
    
    contents.forEach(file => {
      if (file.type === 'file') {
        const extension = this.getFileExtension(file.name);
        const language = this.getLanguageFromExtension(extension);
        
        if (language) {
          if (!languageStats[language]) {
            languageStats[language] = {
              name: language,
              files: [],
              count: 0,
            };
          }
          
          languageStats[language].files.push(file.name);
          languageStats[language].count++;
        }
      }
    });

    // Convert to array and calculate confidence
    const totalFiles: number = Object.values(languageStats).reduce((sum: number, lang: any) => sum + lang.count, 0) as number;
    
    if (totalFiles === 0) {
      return [];
    }
    
    return Object.values(languageStats).map((lang: any) => ({
      name: lang.name,
      confidence: lang.count / totalFiles,
      files: lang.files,
    })).sort((a: any, b: any) => b.confidence - a.confidence);
  }

  private getFileExtension(filename: string): string {
    const parts = filename.split('.');
    return parts.length > 1 ? `.${parts.pop()}` : '';
  }

  private getLanguageFromExtension(extension: string): string | null {
    for (const [language, extensions] of Object.entries(this.languageExtensions)) {
      if (extensions.includes(extension)) {
        return language;
      }
    }
    return null;
  }
}