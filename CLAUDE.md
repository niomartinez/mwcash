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
# OR (with redirect handling)
python server-config.py       # Custom server handling /index.jsp redirects
```

### Testing
No formal testing framework is configured. Manual testing is done by starting the server and testing functionality in browser.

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

### Architecture Overview

**Technology Stack:**
- Static HTML/CSS/JavaScript website (no build process required)
- **Frontend Framework:** jQuery 3.7.1 + jQuery UI 1.14.1
- **CSS Framework:** Bootstrap 5.3.7 + Custom CSS (~500KB)
- **Icons:** Font Awesome 6 (replacing original icomoon fonts)
- **Animation:** Anime.min.js for UI animations
- **Carousel:** Swiper Bundle for image/content sliders

**JavaScript Architecture:**
- **Modular Pattern:** Feature-based modules (LoginHandler, GameHallUtils, etc.)
- **Namespace Pattern:** Global objects to prevent conflicts (e.g., `LoginHandler = {}`)
- **Event-Driven:** Heavy use of jQuery event handlers and AJAX
- **Utility-First:** Dedicated utility modules (JSUtil, CookieUtil, DeviceIdUtils)

**Key Architectural Patterns:**
1. **Handler Pattern:** Specialized handlers for features (loginHandler.js, bonusEvent.js, jackpotHandler.js)
2. **AJAX Communication:** All server interactions via postAjax utility with error handling
3. **Progressive Web App:** Service worker for offline functionality
4. **Multi-language Support:** I18N system with dynamic language switching
5. **Device Detection:** Mobile/desktop responsive behavior with device-specific logic

### Local Development Workflow
1. Start local server: `python -m http.server 8080` or `python server-config.py`
2. Access website at `http://localhost:8080`
3. Test all functionality including login modals and game navigation
4. No build step required - all files served directly

## Silent QA

Nio must never hear a test run, on any platform. Sound stays testable through its traces, never through the Mac's speakers.

- This is a static clone with no test suite and no QA run (see Testing above); checking it means opening the local server in a browser. Its sound code is vendored and minified, so leave it alone: `public/js/AudioPlayer.js` and `public/js/bonusEvent.js` create `new Audio` for bonus and race-win music. The music files they point to (`/theme/media/music/*.mp3`) are not in the repo, so a local page has nothing to play. `public/js/tracking.js` is the LiveChat widget bundle (chat notification sound through an `AudioContext`) and no `<script>` tag loads it. `OfflineAudioContext` in `public/js/DeviceIdUtils.js` is a fingerprint probe and never reaches the speakers.
- If a browser script is ever added (`node_modules` still holds Puppeteer from the original scrape, with no script and no package.json), launch Chromium with `--mute-audio` as the default, with an opt-in variable (`MWCASH_QA_AUDIBLE=1`) to be heard.
- Silence belongs to the build, not to each launch remembering a flag. Quiet only the owned test surfaces; never mute the Mac itself.
