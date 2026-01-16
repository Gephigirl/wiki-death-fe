# Wiki Death

A modern data visualization project built with Vite.

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
wiki-death/
├── src/
│   ├── assets/          # Static assets (fonts, images, etc.)
│   ├── scripts/          # JavaScript modules
│   │   ├── entry.js     # Main entry point
│   │   ├── graphic.js    # Main visualization code
│   │   └── critical.js   # Critical path code
│   ├── styles/          # CSS stylesheets
│   │   ├── main.css      # Main stylesheet entry
│   │   ├── utils/        # Style utilities (variables, reset, etc.)
│   │   └── story/        # Story-specific styles
│   ├── utils/            # Utility functions
│   └── main.js           # Vite entry point
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies
```

## Technologies

- **Vite** - Next generation frontend tooling
- **D3.js** - Data visualization library
- **CSS** - Pure CSS with CSS Variables
- **ES6 Modules** - Modern JavaScript

## Migration Notes

This project has been migrated from Gulp/Webpack to Vite for a modern development experience with:

- Faster HMR (Hot Module Replacement)
- Better ES module support
- Simplified configuration
- Modern build tooling

### Changes from Original

- **Handlebars (.hbs) → HTML**: All Handlebars templates have been converted to pure HTML
- **Stylus (.styl) → CSS**: All Stylus files have been converted to standard CSS with CSS Variables
- **No build-time templating**: The project now uses pure HTML/CSS/JS without preprocessors
