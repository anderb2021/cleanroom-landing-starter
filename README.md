# Cleanroom Landing Page

A modern, responsive landing page for Cleanroom - the enterprise-grade data cleaning and synthetic data generation platform.

## 🚀 Features

- **Modern Design**: Built with Next.js 14 and Tailwind CSS
- **Responsive**: Mobile-first design that works on all devices
- **Blog System**: MDX-based blog with syntax highlighting
- **Waitlist Integration**: Collect user signups with API integration
- **SEO Optimized**: Built-in sitemap, robots.txt, and meta tags
- **Whitepapers**: Dedicated sections for technical documentation
- **Privacy & Terms**: Legal pages included

## 📁 Project Structure

```
├── app/
│   ├── api/subscribe/     # Waitlist signup API
│   ├── blog/              # Blog posts and articles
│   ├── privacy/           # Privacy policy
│   ├── terms/             # Terms of service
│   ├── whitepapers/       # Technical whitepapers
│   └── page.tsx           # Homepage
├── components/
│   ├── Footer.tsx         # Site footer
│   ├── Navbar.tsx         # Navigation bar
│   └── WaitlistForm.tsx   # Waitlist signup form
├── public/
│   └── og.png            # Open Graph image
└── site.config.ts        # Site configuration
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/cleanroom-landing-starter.git
cd cleanroom-landing-starter
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Site Configuration

Edit `site.config.ts` to customize:
- Site name and description
- Social media links
- Navigation menu
- Footer content

### Styling

The project uses Tailwind CSS for styling. Key files:
- `app/globals.css` - Global styles
- `tailwind.config.ts` - Tailwind configuration

### Content

- **Homepage**: Edit `app/page.tsx`
- **Blog Posts**: Add MDX files in `app/blog/`
- **Whitepapers**: Add MDX files in `app/whitepapers/`

## 📝 Blog Posts

The blog system supports MDX files with frontmatter:

```mdx
---
title: "Your Blog Post Title"
description: "Post description"
date: "2024-01-01"
author: "Author Name"
---

# Your Content Here

Markdown content goes here...
```

## 🔗 API Integration

### Waitlist Signup

The waitlist form integrates with an API endpoint at `/api/subscribe`. Update `app/api/subscribe/route.ts` to connect to your email service provider.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support, email support@cleanroom.ai or create an issue in this repository.

---

Built with ❤️ for Cleanroom
