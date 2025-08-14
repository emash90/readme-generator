export interface ITemplate {
  name: string;
  description: string;
  content: string;
  features: string[];
  category?: string;
}

export interface TemplateContext {
  repository: any;
  analysis: any;
  options: any;
  timestamp: string;
}