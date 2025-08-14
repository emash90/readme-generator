export interface IDetector<T = any> {
  detect(contents: any[], ...args: any[]): Promise<T[]>;
}

export interface DetectionResult {
  name: string;
  confidence: number;
  metadata?: Record<string, any>;
}