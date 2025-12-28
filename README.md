# Veteran Alliance Bank - Next.js Website

A modern, Next.js-powered website for Veteran Alliance Bank, converted from a static HTML/CSS website to a full Next.js application with TypeScript and Tailwind CSS.

## 🚀 Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Responsive Design** - Mobile-first approach
- **Interactive Components** - Counter animations, hover effects
- **Custom CSS Variables** - VAB color scheme and branding
- **Font Awesome** icons
- **Light Topography Design** - Professional terrain lines background

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

Build the application for production:

```bash
npm run build
```

## 🚢 Production

Start the production server:

```bash
npm start
```

## 📁 Project Structure

```
vab-nextjs/
├── public/
│   └── assets/
│       ├── Veteran Alliance Bank Logo.png
│       ├── terrainLines (1).png
│       └── vab-scripts.js
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Homepage
│   │   └── globals.css      # Global styles and Tailwind
│   └── components/
│       ├── Navigation.tsx   # Navigation component
│       └── Footer.tsx       # Footer component
└── package.json
```

## 🎨 Styling

The project uses custom CSS variables for the VAB color scheme:

- `--vab-blue`: Primary blue color (#1d376c)
- `--vab-red`: Accent red color (#eb1946)
- `--vab-frost`: Frost/light color (#f0f3f8)
- `--vab-font`: Font text color (#8590a6)
- `--vab-link`: Link color (#98b1e4)
- `--bg-deep`: Deep background (#020715)
- `--bg-panel`: Panel background (#050b19)

## 📄 Pages

The following pages are planned for implementation:

- ✅ `/` - Homepage
- 🔄 `/about` - About Us
- 🔄 `/personal-banking` - Personal Banking
- 🔄 `/home-warranty` - Home Warranty
- 🔄 `/blog` - Blog
- 🔄 `/careers` - Careers
- 🔄 `/swag-store` - Swag Store

## 🔧 Technologies Used

- **Next.js 16.1.1** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome 6.0** - Icons
- **Inter Font** - Typography

## 📝 Notes

- This is a demonstration website for Veteran Alliance Bank
- The website features a professional dark theme with light topography background
- All navigation links are set up, with placeholder routes to be implemented
- Mobile-responsive design with hamburger menu
- Counter animations on the homepage
- Smooth transitions and hover effects

## 🚀 Deployment

This Next.js application can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**
- Any Node.js hosting provider

## 📄 License

© 2024 Veteran Alliance Bank. All rights reserved.

---

**Built with ❤️ for veterans who serve**