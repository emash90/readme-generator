import { extname, basename } from 'path';

export class FileUtils {
  static getFileExtension(filename: string): string {
    return extname(filename);
  }

  static getFileName(filename: string): string {
    return basename(filename);
  }

  static isPackageFile(filename: string): boolean {
    const packageFiles = [
      'package.json',
      'requirements.txt',
      'Gemfile',
      'Cargo.toml',
      'composer.json',
      'go.mod',
      'Pipfile',
      'pyproject.toml',
    ];
    return packageFiles.includes(filename);
  }

  static isConfigFile(filename: string): boolean {
    const configFiles = [
      '.eslintrc.js',
      '.eslintrc.json',
      '.prettierrc',
      'tsconfig.json',
      'webpack.config.js',
      'vite.config.js',
      'jest.config.js',
      'babel.config.js',
      '.babelrc',
    ];
    return configFiles.includes(filename);
  }

  static isIgnoredFile(filename: string): boolean {
    const ignoredPatterns = [
      /^\.git/,
      /node_modules/,
      /\.log$/,
      /^\.DS_Store$/,
      /^\.env/,
      /dist\//,
      /build\//,
      /coverage\//,
    ];
    
    return ignoredPatterns.some(pattern => pattern.test(filename));
  }

  static categorizeFiles(files: any[]): Record<string, any[]> {
    const categories = {
      source: [],
      config: [],
      package: [],
      docs: [],
      other: [],
    };

    files.forEach(file => {
      if (this.isPackageFile(file.name)) {
        categories.package.push(file);
      } else if (this.isConfigFile(file.name)) {
        categories.config.push(file);
      } else if (this.isDocumentationFile(file.name)) {
        categories.docs.push(file);
      } else if (this.isSourceFile(file.name)) {
        categories.source.push(file);
      } else {
        categories.other.push(file);
      }
    });

    return categories;
  }

  private static isDocumentationFile(filename: string): boolean {
    const docPatterns = [
      /readme/i,
      /\.md$/,
      /docs?\//,
      /changelog/i,
      /license/i,
    ];
    return docPatterns.some(pattern => pattern.test(filename));
  }

  private static isSourceFile(filename: string): boolean {
    const sourceExtensions = [
      '.js', '.jsx', '.ts', '.tsx',
      '.py', '.java', '.cs', '.cpp', '.c',
      '.go', '.rs', '.php', '.rb', '.kt',
      '.swift', '.dart', '.scala', '.sh',
    ];
    const ext = this.getFileExtension(filename);
    return sourceExtensions.includes(ext);
  }
}