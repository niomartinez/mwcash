const scrape = require('website-scraper');
const fs = require('fs').promises;
const path = require('path');

async function quickDownload(url, outputDir = 'complete-clone') {
  const options = {
    urls: [url],
    directory: outputDir,
    sources: [
      {selector: 'img', attr: 'src'},
      {selector: 'link[rel="stylesheet"]', attr: 'href'},
      {selector: 'script', attr: 'src'}
    ],
    subdirectories: [
      {directory: 'img', extensions: ['.jpg', '.png', '.svg', '.gif', '.webp', '.ico']},
      {directory: 'css', extensions: ['.css']},
      {directory: 'js', extensions: ['.js']}
    ],
    requestConcurrency: 5,
    maxDepth: 1,
    filenameGenerator: 'bySiteStructure'
  };

  try {
    console.log(`Downloading from: ${url}`);
    await scrape(options);
    console.log(`Complete clone saved to: ${outputDir}`);
  } catch (error) {
    console.error('Download failed:', error.message);
  }
}

quickDownload('https://www.mwcash888.com/');