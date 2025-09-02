const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const fs = require('fs').promises;
const path = require('path');

puppeteer.use(StealthPlugin());

async function fastClone(url, outputDir = 'fast-clone') {
  let browser;
  
  try {
    console.log('Launching browser...');
    browser = await puppeteer.launch({
      headless: false,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 768 });
    
    console.log(`Navigating to: ${url}`);
    await page.goto(url, { 
      waitUntil: 'networkidle0',
      timeout: 60000 
    });

    console.log('Waiting for content...');
    await new Promise(resolve => setTimeout(resolve, 15000));
    
    // Scroll to load lazy content
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 2);
    });
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Capturing HTML...');
    let html = await page.content();
    
    // Simple path replacements for common paths
    const baseUrl = new URL(url).origin;
    
    // Replace common asset paths
    html = html.replaceAll(/\/theme\/CSS\/[^"'\s?]*/g, (match) => {
      const fileName = path.basename(match.split('?')[0]);
      return `css/${fileName}`;
    });
    
    html = html.replaceAll(/\/js\/[^"'\s?]*/g, (match) => {
      const fileName = path.basename(match.split('?')[0]);
      return `js/${fileName}`;
    });
    
    html = html.replaceAll(/\/img\/[^"'\s?]*/g, (match) => {
      const fileName = path.basename(match.split('?')[0]);
      return `img/${fileName}`;
    });
    
    // Remove problematic requests
    html = html.replaceAll(/\/service\/[^"'\s]*/g, '#');
    html = html.replaceAll(baseUrl, '.');
    
    await fs.mkdir(outputDir, { recursive: true });
    await fs.writeFile(path.join(outputDir, 'index.html'), html);
    
    console.log(`HTML saved to: ${outputDir}/index.html`);
    console.log('Clone completed!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

if (require.main === module) {
  const url = process.argv[2];
  if (!url) {
    console.log('Usage: node fast-scraper.js <URL>');
    process.exit(1);
  }
  
  fastClone(url);
}

module.exports = fastClone;