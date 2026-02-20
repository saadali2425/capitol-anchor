# CapitalAnchor Landing Page

A premium SaaS landing page for CapitalAnchor - Institutional-Grade Investor Portal for Real Estate Sponsors.

## Tech Stack

- **Vite** - Build tool and dev server
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder, ready for deployment to Vercel or any static hosting service.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Hero.tsx          # Hero section with headline and CTAs
    Problem.tsx       # Problem section with 3 cards
    Solution.tsx      # Solution section with 4 feature cards
    HowItWorks.tsx    # How it works section with 3 steps
    CTA.tsx           # Call-to-action section
    Footer.tsx        # Footer component
  App.tsx             # Main app component
  main.tsx            # Entry point
  index.css           # Global styles with Tailwind
```

## Deployment

This project is optimized for Vercel deployment. Simply connect your repository to Vercel and it will automatically build and deploy.

## License

Private - CapitalAnchor
