async function cloneWebsite(url, outputDir = 'cloned-site') {
  const scrape = await import('website-scraper');
  const options = {
    urls: [url],
    directory: outputDir,
    sources: [
      {selector: 'img', attr: 'src'},
      {selector: 'link[rel="stylesheet"]', attr: 'href'},
      {selector: 'script', attr: 'src'},
      {selector: 'link[rel="icon"]', attr: 'href'},
      {selector: 'video', attr: 'src'},
      {selector: 'source', attr: 'src'}
    ],
    subdirectories: [
      {directory: 'img', extensions: ['.jpg', '.png', '.svg', '.gif', '.webp', '.ico']},
      {directory: 'css', extensions: ['.css']},
      {directory: 'js', extensions: ['.js']},
      {directory: 'fonts', extensions: ['.woff', '.woff2', '.ttf', '.eot']},
      {directory: 'media', extensions: ['.mp4', '.webm', '.ogg', '.mp3']}
    ],
    requestConcurrency: 2,
    maxDepth: 2
  };

  try {
    console.log(`Starting to clone: ${url}`);
    const result = await scrape.default(options);
    console.log(`Successfully cloned to: ${outputDir}`);
    console.log(`Downloaded ${result.length} resources`);
    return result;
  } catch (error) {
    console.error('Error during scraping:', error);
    throw error;
  }
}

// Usage: node scraper.js <URL>
if (require.main === module) {
  const url = process.argv[2];
  if (!url) {
    console.log('Usage: node scraper.js <URL>');
    process.exit(1);
  }
  
  cloneWebsite(url)
    .then(() => console.log('Cloning completed!'))
    .catch(err => {
      console.error('Cloning failed:', err.message);
      process.exit(1);
    });
}

module.exports = cloneWebsite;