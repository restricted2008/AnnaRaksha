# ANNARAKSHA 🌾

> **Farm to Fork Tracking** - A mobile-first React application for agricultural supply chain tracking

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.6-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF.svg)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📱 Demo

**Live Demo:** [Coming Soon](#) <!-- Replace with your deployed URL -->

### Demo Credentials

| Role | Mobile Number | Password |
|------|---------------|----------|
| **Farmer** | +91-9876543210 | 12345678 |
| **Distributor** | +91-9876543220 | 12345678 |
| **Consumer** | +91-9876543230 | 12345678 |

### Demo Batch IDs for QR Scanning
- `batch_demo_001` - Wheat (500kg, ₹12,500)
- `batch_demo_002` - Rice (300kg, ₹9,000) 
- `batch_demo_003` - Cotton (200kg, ₹16,000)

## ✨ Features

### 🔐 Authentication & Authorization
- Mobile number-based login/registration
- Role-based access control (Farmer, Distributor, Consumer, Admin)
- ID verification with validation (Aadhaar, PAN, Passport, Voter ID)
- Mandatory photo upload for registration
- Secure localStorage-based session management

### 🌍 Multi-language Support
- **English** and **Hindi** translations
- Easy language switching
- Persistent language preference
- RTL-ready architecture (extensible)

### 👨‍🌾 Farmer Features
- **Batch Registration:** Crop type, quantity, pricing, harvest dates
- **QR Code Generation:** Unique QR codes for each batch
- **Photo Upload:** Multiple product photos per batch
- **Dashboard Analytics:** Revenue tracking, batch statistics
- **Real-time Calculations:** Auto-calculate total values
- **Mobile Navigation:** Bottom tab navigation

### 🚚 Distributor Features
- **Batch Management:** View and manage farmer batches
- **Status Updates:** Track shipment status (Created → In Transit → Stored → Sold)
- **Logistics Dashboard:** Delivery management interface

### 🛒 Consumer Features
- **QR Code Scanning:** Camera-based or manual batch ID entry
- **Product Verification:** Instant authenticity verification
- **Batch Details:** Complete product traceability information
- **Trust Indicators:** Green checkmarks for verified products

### 👨‍💼 Admin Features
- **System Dashboard:** High-level analytics and statistics
- **User Management:** Farmer, distributor, consumer oversight
- **Batch Analytics:** Supply chain insights and trends

## 🏗️ Technical Architecture

### Frontend Stack
- **React 18.2** - Modern React with hooks
- **React Router 6.26** - Client-side routing with protected routes
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Vite 5.0** - Lightning-fast build tool
- **Lucide React** - Beautiful SVG icons

### UI/UX Features
- **Mobile-First Design** - Strict 360px max-width constraint
- **Responsive Layout** - Optimized for mobile devices
- **Smooth Animations** - CSS transitions and animations
- **Touch-Friendly** - Large tap targets, swipe gestures
- **Accessibility** - Screen reader friendly, keyboard navigation

### State Management
- **localStorage** - Persistent client-side storage
- **React Hooks** - useState, useEffect for component state
- **Context-free** - Simple prop-based state management

### Internationalization
- **react-i18next** - Complete i18n solution
- **JSON Translations** - Structured translation files
- **Dynamic Language Switching** - Runtime language changes
- **Fallback Support** - English as default fallback

### Code Quality
- **ESLint** - Code linting and formatting
- **Component Structure** - Organized, reusable components
- **Utility Functions** - Centralized helper functions
- **Type Safety** - PropTypes validation (optional)

## 📁 Project Structure

```
annaraksha-app/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable components
│   │   └── BottomNav.jsx   # Mobile navigation
│   ├── pages/               # Route components
│   │   ├── Login.jsx       # Authentication
│   │   ├── Register.jsx    # User registration
│   │   ├── RoleSelection.jsx
│   │   ├── LanguageSelection.jsx
│   │   ├── farmer/         # Farmer role pages
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── RegisterBatch.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── distributor/    # Distributor pages
│   │   │   └── Home.jsx
│   │   ├── consumer/       # Consumer pages
│   │   │   └── Scan.jsx
│   │   └── admin/          # Admin pages
│   │       └── Dashboard.jsx
│   ├── i18n/               # Internationalization
│   │   ├── index.js        # i18n configuration
│   │   └── locales/        # Translation files
│   │       ├── en.json     # English translations
│   │       └── hi.json     # Hindi translations
│   ├── utils/              # Utility functions
│   │   ├── storage.js      # localStorage helpers
│   │   └── mockData.js     # Demo data & validation
│   ├── assets/             # Static assets
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0+ 
- **npm** 8.0+ or **yarn** 1.22+
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/annaraksha-app.git
   cd annaraksha-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality
```

## 🌐 Deployment

### Build for Production

```bash
# Create optimized production build
npm run build

# Files will be generated in the `dist/` directory
```

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod
```

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Deploy automatically on every commit

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

### Environment Variables

Create `.env` file for environment-specific configurations:

```bash
VITE_API_BASE_URL=https://your-api-url.com
VITE_APP_VERSION=1.0.0
VITE_SENTRY_DSN=your-sentry-dsn
```

## 📱 Mobile Optimization

### Performance
- **Vite optimizations** - Fast bundling and tree shaking
- **Image optimization** - WebP format support
- **Code splitting** - Route-based lazy loading
- **Cache strategy** - Aggressive caching for static assets

### Mobile Features
- **PWA Ready** - Service worker support (coming soon)
- **Offline Support** - localStorage-based data persistence
- **Touch Gestures** - Swipe navigation and interactions
- **Responsive Images** - Multiple image sizes for different screens

### Cross-browser Support
- **Chrome/Edge** 90+
- **Firefox** 88+
- **Safari** 14+
- **Mobile browsers** - iOS Safari 14+, Chrome Mobile 90+

## 🛠️ Customization

### Theme Customization

Edit `tailwind.config.js` to customize colors and design tokens:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#2E7D32',
        // Add your brand colors
      }
    }
  }
}
```

### Adding New Languages

1. Create new translation file in `src/i18n/locales/`
2. Add language configuration in `src/i18n/index.js`
3. Update language selector in `LanguageSelection.jsx`

### Adding New Features

1. Create new page components in appropriate role folders
2. Add routes in `App.jsx`
3. Update navigation in `BottomNav.jsx` if needed
4. Add translations in language files

## 🔧 API Integration

The app currently uses localStorage for demo purposes. To integrate with a real backend:

1. **Replace storage functions** in `src/utils/storage.js`
2. **Add HTTP client** (axios/fetch) for API calls
3. **Update authentication** flow with JWT tokens
4. **Add error handling** for network requests
5. **Implement real-time updates** with WebSockets/SSE

Example API service structure:
```javascript
// src/services/api.js
export const authService = {
  login: (credentials) => fetch('/api/login', ...),
  register: (userData) => fetch('/api/register', ...),
}

export const batchService = {
  create: (batchData) => fetch('/api/batches', ...),
  getById: (id) => fetch(`/api/batches/${id}`, ...),
}
```

## 🧪 Testing

### Unit Testing (Future)
```bash
# Add testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm run test
```

### E2E Testing (Future)
```bash
# Add Cypress
npm install --save-dev cypress

# Run E2E tests
npm run cypress:open
```

## 🔐 Security Considerations

### Current Implementation
- **Client-side only** - All data stored in localStorage
- **No real authentication** - Demo credentials only
- **XSS Protection** - React's built-in XSS protection

### Production Recommendations
- **HTTPS enforced** - SSL/TLS encryption
- **JWT authentication** - Secure token-based auth
- **API rate limiting** - Prevent abuse
- **Input sanitization** - Server-side validation
- **CORS configuration** - Proper cross-origin settings

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow existing code structure and naming conventions
- Add comments for complex logic
- Update translations for new text content
- Test on multiple screen sizes
- Ensure mobile-first responsive design

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Lucide** - For the beautiful icon set
- **Vite** - For the lightning-fast build tool
- **Open Source Community** - For all the amazing libraries

## 📞 Support

- **GitHub Issues** - [Create an issue](https://github.com/yourusername/annaraksha-app/issues)
- **Discussions** - [GitHub Discussions](https://github.com/yourusername/annaraksha-app/discussions)
- **Email** - support@annaraksha.com

---

<p align="center">
  <strong>Built with ❤️ for farmers and agricultural communities</strong><br>
  <em>ANNARAKSHA - Ensuring food safety from farm to fork</em>
</p>
