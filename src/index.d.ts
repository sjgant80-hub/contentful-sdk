/**
 * contentful-sdk TypeScript declarations
 */
export interface ContentfulOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Contentful {
  constructor(options?: ContentfulOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Contentful;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
