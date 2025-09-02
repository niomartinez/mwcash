const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const fs = require('fs').promises;
const path = require('path');

puppeteer.use(StealthPlugin());

async function downloadResource(url, outputPath) {
  try {
    const response = await fetch(url);
    if (!response.ok) return false;
    
    const buffer = await response.arrayBuffer();
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, Buffer.from(buffer));
    return true;
  } catch (error) {
    console.log(`Failed to download: ${url}`);
    return false;
  }
}

async function cloneWebsiteWithPuppeteer(url, outputDir = 'puppeteer-clone') {
  let browser;
  
  try {
    console.log('Launching browser...');
    browser = await puppeteer.launch({
      headless: false,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });

    const page = await browser.newPage();
    
    await page.setViewport({ width: 1366, height: 768 });
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
    
    console.log(`Navigating to: ${url}`);
    await page.goto(url, { 
      waitUntil: 'networkidle0',
      timeout: 60000 
    });

    console.log('Waiting for dynamic content to load...');
    await new Promise(resolve => setTimeout(resolve, 10000));
    
    // Scroll to trigger lazy loading
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight / 2);
    });
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Extracting page content...');
    const html = await page.content();
    
    const resources = await page.evaluate(() => {
      const resources = [];
      
      // Images
      document.querySelectorAll('img').forEach(img => {
        if (img.src) resources.push({type: 'img', url: img.src, selector: 'img[src="' + img.src + '"]'});
      });
      
      // CSS files
      document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
        if (link.href) resources.push({type: 'css', url: link.href, selector: 'link[href="' + link.href + '"]'});
      });
      
      // JavaScript files
      document.querySelectorAll('script[src]').forEach(script => {
        if (script.src) resources.push({type: 'js', url: script.src, selector: 'script[src="' + script.src + '"]'});
      });
      
      // Icon fonts
      document.querySelectorAll('link[rel*="icon"]').forEach(link => {
        if (link.href) resources.push({type: 'img', url: link.href, selector: 'link[href="' + link.href + '"]'});
      });
      
      // Font files from CSS
      const stylesheets = Array.from(document.styleSheets);
      stylesheets.forEach(sheet => {
        try {
          const rules = Array.from(sheet.cssRules || sheet.rules || []);
          rules.forEach(rule => {
            if (rule.style) {
              const cssText = rule.cssText || rule.style.cssText || '';
              
              // Extract font URLs
              const fontMatches = cssText.match(/url\(['"]?([^'")\s]+\.(woff2?|ttf|eot|otf))['"]?\)/gi);
              if (fontMatches) {
                fontMatches.forEach(match => {
                  const urlMatch = match.match(/url\(['"]?([^'")\s]+)['"]?\)/);
                  if (urlMatch) {
                    try {
                      const fontUrl = new URL(urlMatch[1], window.location.origin).href;
                      resources.push({type: 'font', url: fontUrl});
                    } catch (e) {}
                  }
                });
              }
              
              // Extract background images
              const bgMatches = cssText.match(/background(?:-image)?\s*:\s*url\(['"]?([^'")\s]+)['"]?\)/gi);
              if (bgMatches) {
                bgMatches.forEach(match => {
                  const urlMatch = match.match(/url\(['"]?([^'")\s]+)['"]?\)/);
                  if (urlMatch) {
                    try {
                      const bgUrl = new URL(urlMatch[1], window.location.origin).href;
                      resources.push({type: 'img', url: bgUrl});
                    } catch (e) {}
                  }
                });
              }
            }
          });
        } catch (e) {
          // Skip inaccessible stylesheets (CORS)
        }
      });
      
      // Check inline styles for background images
      document.querySelectorAll('*').forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.backgroundImage && style.backgroundImage !== 'none') {
          const match = style.backgroundImage.match(/url\(['"]?([^'")\s]+)['"]?\)/);
          if (match) {
            try {
              const bgUrl = new URL(match[1], window.location.origin).href;
              resources.push({type: 'img', url: bgUrl});
            } catch (e) {}
          }
        }
      });
      
      return resources;
    });

    console.log(`Found ${resources.length} resources to download`);

    await fs.mkdir(outputDir, { recursive: true });
    await fs.mkdir(path.join(outputDir, 'css'), { recursive: true });
    await fs.mkdir(path.join(outputDir, 'js'), { recursive: true });
    await fs.mkdir(path.join(outputDir, 'img'), { recursive: true });
    await fs.mkdir(path.join(outputDir, 'fonts'), { recursive: true });

    let modifiedHtml = html;
    let downloadCount = 0;

    for (const resource of resources) {
      try {
        const urlObj = new URL(resource.url);
        const fileName = path.basename(urlObj.pathname) || 'index' + path.extname(urlObj.pathname);
        let localPath;
        let relativePath;

        if (resource.type === 'img') {
          localPath = path.join(outputDir, 'img', fileName);
          relativePath = 'img/' + fileName;
        } else if (resource.type === 'css') {
          localPath = path.join(outputDir, 'css', fileName);
          relativePath = 'css/' + fileName;
        } else if (resource.type === 'js') {
          localPath = path.join(outputDir, 'js', fileName);
          relativePath = 'js/' + fileName;
        } else if (resource.type === 'font') {
          localPath = path.join(outputDir, 'fonts', fileName);
          relativePath = 'fonts/' + fileName;
        }

        const success = await downloadResource(resource.url, localPath);
        if (success) {
          // Replace ALL occurrences of this URL
          modifiedHtml = modifiedHtml.replaceAll(resource.url, relativePath);
          downloadCount++;
          console.log(`Downloaded: ${fileName}`);
        }
      } catch (error) {
        console.log(`Skipped invalid URL: ${resource.url}`);
      }
    }

    // Additional cleanup for common problematic paths
    const baseUrl = new URL(url).origin;
    
    // Fix relative paths that might still point to original server
    modifiedHtml = modifiedHtml.replaceAll(/\/theme\/CSS\/[^"'\s]*/g, (match) => {
      const fileName = path.basename(match);
      return `css/${fileName}`;
    });
    
    modifiedHtml = modifiedHtml.replaceAll(/\/js\/[^"'\s]*/g, (match) => {
      const fileName = path.basename(match);
      return `js/${fileName}`;
    });
    
    modifiedHtml = modifiedHtml.replaceAll(/\/img\/[^"'\s]*/g, (match) => {
      const fileName = path.basename(match);
      return `img/${fileName}`;
    });
    
    modifiedHtml = modifiedHtml.replaceAll(/\/fonts\/[^"'\s]*/g, (match) => {
      const fileName = path.basename(match);
      return `fonts/${fileName}`;
    });
    
    // Fix font URLs in CSS content
    modifiedHtml = modifiedHtml.replaceAll(/url\(['"]?([^'")\s]+\.(woff2?|ttf|eot|otf))['"]?\)/gi, (match, fontUrl) => {
      const fileName = path.basename(fontUrl);
      return `url('fonts/${fileName}')`;
    });
    
    // Remove problematic external requests
    modifiedHtml = modifiedHtml.replaceAll(/\/service\/[^"'\s]*/g, '#');
    modifiedHtml = modifiedHtml.replaceAll(baseUrl, '.');

    await fs.writeFile(path.join(outputDir, 'index.html'), modifiedHtml);
    
    console.log(`Successfully cloned website!`);
    console.log(`- HTML saved to: ${outputDir}/index.html`);
    console.log(`- Downloaded ${downloadCount} assets`);
    console.log(`- Total files: ${downloadCount + 1}`);

  } catch (error) {
    console.error('Error during scraping:', error);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

if (require.main === module) {
  const url = process.argv[2];
  if (!url) {
    console.log('Usage: node puppeteer-scraper.js <URL>');
    process.exit(1);
  }
  
  cloneWebsiteWithPuppeteer(url)
    .then(() => console.log('Cloning completed!'))
    .catch(err => {
      console.error('Cloning failed:', err.message);
      process.exit(1);
    });
}

module.exports = cloneWebsiteWithPuppeteer;