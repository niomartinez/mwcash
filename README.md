# MWCASH Website Clone

A complete website clone of the MWCASH online casino website. This is a static HTML/CSS/JavaScript project with no build process required.

## Getting Started

After cloning this repository, follow these steps:

### 1. Clone the Repository
```bash
git clone <repository-url>
cd mwcash
```

### 2. Start the Local Server
Since this is a static website, you just need to serve the files. Choose one of these options:

**Option A: Python HTTP Server (Recommended)**
```bash
python -m http.server 8080
# OR for Python 3
python3 -m http.server 8080
```

**Option B: Custom Server (Handles redirects)**
```bash
python server-config.py
```

### 3. Access the Website
Open your browser and navigate to:
```
http://localhost:8080
```

The main website will be served from `public/index.html`.

## Project Structure

- `public/` - Main website files
  - `index.html` - Main page
  - `css/` - Stylesheets
  - `js/` - JavaScript files
  - `img/` - Images and media
  - `fonts/` - Web fonts
- `server-config.py` - Custom Python server with redirect handling

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: Bootstrap 5.3.7
- **JavaScript Libraries**: jQuery 3.7.1, jQuery UI 1.14.1
- **Icons**: Font Awesome 6
- **Animation**: Anime.js
- **Carousel**: Swiper Bundle

## Features

- Responsive design for mobile and desktop
- Interactive login modals
- Game navigation system
- Bonus and jackpot displays
- Multi-language support (i18n)
- Progressive Web App features

## Development Notes

- No build process required - all files are served directly
- No dependencies to install (all libraries included via CDN)
- Test functionality by starting the server and using a web browser
- All game links and interactions are functional in the UI