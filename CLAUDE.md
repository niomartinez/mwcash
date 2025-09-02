# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a completed website clone of the MWCASH online casino website (www.mwcash888.com). The project was created using Puppeteer scraping and has been cleaned up for production deployment.

## Available Commands

### Development
```bash
python -m http.server 8080     # Start local HTTP server on port 8080
# OR
python3 -m http.server 8080    # Alternative Python 3 command
```

## Project Structure

### Core Files
- `index.html` - Main website page
- `css/` - Stylesheets including Font Awesome integration
- `js/` - JavaScript files for website functionality
- `img/` - Images and media assets
- `fonts/` - Web fonts
- `theme/` - Additional theme assets and images

### Key Features Implemented
- **Font Awesome Integration**: Replaced missing icomoon font with Font Awesome 6 icons
- **Responsive Design**: Bootstrap 5 integration for mobile compatibility
- **Interactive Elements**: Login modals, game navigation, and bonus systems
- **Asset Optimization**: Organized directory structure for efficient loading

### Local Development Workflow
1. Start local server: `python -m http.server 8080`
2. Access website at `http://localhost:8080`
3. Test all functionality including login modals and game navigation