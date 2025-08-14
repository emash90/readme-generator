import { Injectable } from '@nestjs/common';
import * as Handlebars from 'handlebars';

@Injectable()
export class GeneratorService {
  constructor() {
    this.registerHelpers();
  }

  async generate(template: string, analysisResult: any, options: any = {}): Promise<string> {
    try {
      const compiledTemplate = Handlebars.compile(template);
      
      const context = {
        ...analysisResult,
        options,
        helpers: {
          formatDate: (date: string) => new Date(date).toLocaleDateString(),
          capitalize: (str: string) => str.charAt(0).toUpperCase() + str.slice(1),
          join: (array: any[], separator = ', ') => array.join(separator),
        },
      };
      
      return compiledTemplate(context);
    } catch (error) {
      throw new Error(`Failed to generate README: ${error.message}`);
    }
  }

  private registerHelpers() {
    Handlebars.registerHelper('eq', (a, b) => a === b);
    Handlebars.registerHelper('ne', (a, b) => a !== b);
    Handlebars.registerHelper('gt', (a, b) => a > b);
    Handlebars.registerHelper('lt', (a, b) => a < b);
    Handlebars.registerHelper('and', (a, b) => a && b);
    Handlebars.registerHelper('or', (a, b) => a || b);
    
    Handlebars.registerHelper('capitalize', (str) => {
      if (typeof str !== 'string') return '';
      return str.charAt(0).toUpperCase() + str.slice(1);
    });
    
    Handlebars.registerHelper('join', (array, separator = ', ') => {
      if (!Array.isArray(array)) return '';
      return array.join(separator);
    });
    
    Handlebars.registerHelper('formatDate', (date) => {
      return new Date(date).toLocaleDateString();
    });
  }
}