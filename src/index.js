/**
 * datadog-sdk · sovereign wrapper for Datadog
 * Monitoring
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.datadoghq.com/api/latest/
 * Homepage: https://datadoghq.com
 */

export class Datadog {
  constructor({ apiKey, baseURL = 'https://datadoghq.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.datadoghq.com/api/latest/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('datadog ' + res.status);
    return res.json();
  }
}

export default Datadog;

// Metadata
export const meta = {
  "name": "Datadog",
  "category": "Monitoring",
  "homepage": "https://datadoghq.com",
  "docs_url": "https://docs.datadoghq.com/api/latest/",
  "endpoints_count": 0
};
