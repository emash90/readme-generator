export class StringUtils {
  static capitalize(str: string): string {
    if (!str || typeof str !== 'string') return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  static kebabToTitle(str: string): string {
    return str
      .split('-')
      .map(word => this.capitalize(word))
      .join(' ');
  }

  static camelToTitle(str: string): string {
    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, match => match.toUpperCase())
      .trim();
  }

  static truncate(str: string, maxLength: number, suffix = '...'): string {
    if (!str || str.length <= maxLength) return str;
    return str.substring(0, maxLength - suffix.length) + suffix;
  }

  static slugify(str: string): string {
    return str
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  static formatPercentage(value: number, decimals = 1): string {
    return `${(value * 100).toFixed(decimals)}%`;
  }

  static pluralize(word: string, count: number): string {
    if (count === 1) return word;
    
    const irregulars: Record<string, string> = {
      child: 'children',
      person: 'people',
      man: 'men',
      woman: 'women',
      mouse: 'mice',
      tooth: 'teeth',
      foot: 'feet',
      goose: 'geese',
    };

    if (irregulars[word]) return irregulars[word];
    
    if (word.endsWith('y') && !['a', 'e', 'i', 'o', 'u'].includes(word[word.length - 2])) {
      return word.slice(0, -1) + 'ies';
    }
    
    if (word.endsWith('s') || word.endsWith('sh') || word.endsWith('ch') || 
        word.endsWith('x') || word.endsWith('z')) {
      return word + 'es';
    }
    
    return word + 's';
  }

  static extractUrls(text: string): string[] {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.match(urlRegex) || [];
  }

  static removeMarkdown(text: string): string {
    return text
      .replace(/[*_~`]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/#+\s*/g, '')
      .replace(/>\s*/g, '')
      .replace(/^\s*[-*+]\s*/gm, '');
  }
}