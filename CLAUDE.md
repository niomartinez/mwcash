# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a web scraping project designed to clone the MWCASH online casino website (www.mwcash888.com). The project implements multiple scraping strategies and includes a local development server for testing scraped content.

## Available Commands

### Development
```bash
npm run serve        # Start local HTTP server on port 8080
npm run scrape       # Execute main Puppeteer scraper
node start-server.js # Alternative way to start local server
```

### Scraping Commands
```bash
node puppeteer-scraper.js [url]  # Advanced Puppeteer scraping with stealth mode
node scraper.js [url]            # Basic website scraping
node fast-scraper.js [url]       # HTML-only fast scraping
node assets-only.js [url]        # CSS/JS assets only
node quick-complete.js [url]     # Fast complete website download
```

## Architecture Overview

### Multiple Scraping Strategies
The project uses a **Strategy Pattern** with five different scraping approaches:

1. **puppeteer-scraper.js** - Main scraper using Puppeteer with stealth mode for JavaScript-heavy sites
2. **scraper.js** - Basic scraping using website-scraper library
3. **fast-scraper.js** - Lightweight HTML-only scraping
4. **assets-only.js** - Downloads only CSS and JavaScript files
5. **quick-complete.js** - Fast complete website download

### Key Technologies
- **Puppeteer + Stealth Plugin**: Bypasses bot detection and handles dynamic content
- **website-scraper**: Simple website cloning library
- **http-server**: Local development server

### Output Structure
Scraped content is saved to `puppeteer-clone/` with organized subdirectories:
- `css/` - Stylesheets
- `js/` - JavaScript files  
- `img/` - Images and media
- `fonts/` - Web fonts
- `index.html` - Main HTML file

### Advanced Scraping Features
The main Puppeteer scraper implements:
- **Dynamic Content Loading**: Scrolling and waiting patterns for lazy-loaded content
- **Comprehensive Asset Discovery**: Extracts resources from DOM, computed styles, and CSS rules
- **Path Normalization**: Converts absolute URLs to relative paths for local serving
- **Stealth Mode**: Uses puppeteer-extra-plugin-stealth to bypass bot protection

### Local Development Workflow
1. Run scraper to download content: `npm run scrape`
2. Start local server: `npm run serve`
3. Access scraped content at `http://localhost:8080`

## File Organization
- Root directory contains multiple scraping scripts for different use cases
- `puppeteer-clone/` contains the complete scraped website ready for local serving
- Each scraper can be run independently with different target URLs