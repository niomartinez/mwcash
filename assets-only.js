import scrape from 'website-scraper';

const options = {
  urls: ['https://www.mwcash888.com/'],
  directory: 'assets-temp',
  sources: [
    {selector: 'link[rel="stylesheet"]', attr: 'href'},
    {selector: 'script', attr: 'src'}
  ],
  subdirectories: [
    {directory: 'css', extensions: ['.css']},
    {directory: 'js', extensions: ['.js']}
  ],
  requestConcurrency: 3,
  maxDepth: 1
};

try {
  console.log('Downloading CSS and JS...');
  await scrape(options);
  console.log('Assets downloaded to assets-temp/');
} catch (error) {
  console.error('Download failed:', error.message);
}