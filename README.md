# Med Tech - Hospital Management Solution

A modern React.js application for hospital management with a clean, professional UI.

## Features

- **Modern UI/UX**: Clean, next-generation design with consistent color theme
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Service Overview**: Clear description of hospital management offerings
- **Pricing Plans**: Three tiers - Free, Premium, and Premium Pro
- **Professional Layout**: Header with branding and sign-in functionality

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd medtechui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

## Project Structure

```
medtechui/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── ServiceDescription.js
│   │   ├── ServiceDescription.css
│   │   ├── PricingPlans.js
│   │   └── PricingPlans.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (use with caution)

## Design Features

- **Color Theme**: Consistent purple gradient theme (#667eea to #764ba2)
- **Modern Effects**: Glass-morphism effects, subtle animations, and hover states
- **Typography**: Clean, readable fonts with proper hierarchy
- **Responsive**: Mobile-first design approach
- **Accessibility**: Proper contrast ratios and semantic HTML

## Customization

You can easily customize the application by:
- Modifying colors in the CSS files
- Updating plan features in `PricingPlans.js`
- Changing service descriptions in `ServiceDescription.js`
- Adding new components as needed
