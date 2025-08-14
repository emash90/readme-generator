export interface IParser<T = any> {
  parse(content: string): Promise<T>;
  canParse(filename: string): boolean;
}

export interface ParseResult {
  success: boolean;
  data?: any;
  error?: string;
}