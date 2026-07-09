/**
 * contentful-sdk · sovereign wrapper for Contentful
 * CMS
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://www.contentful.com/developers/docs/references/
 * Homepage: https://contentful.com
 */

export class Contentful {
  constructor({ apiKey, baseURL = 'https://contentful.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://www.contentful.com/developers/docs/references/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('contentful ' + res.status);
    return res.json();
  }
}

export default Contentful;

// Metadata
export const meta = {
  "name": "Contentful",
  "category": "CMS",
  "homepage": "https://contentful.com",
  "docs_url": "https://www.contentful.com/developers/docs/references/",
  "endpoints_count": 0
};
