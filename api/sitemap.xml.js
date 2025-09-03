import { readFileSync } from 'fs';
import { join } from 'path';

export default function handler(req, res) {
  try {
    const sitemapPath = join(process.cwd(), 'sitemap.xml');
    const sitemap = readFileSync(sitemapPath, 'utf8');
    
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.status(200).send(sitemap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load sitemap' });
  }
}