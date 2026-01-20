## Packages
framer-motion | Smooth animations for page transitions and entry effects
react-helmet | SEO management for head tags (title, meta descriptions)
lucide-react | Iconography (already in base but emphasizing usage)
react-hook-form | Form handling
zod | Schema validation
@hookform/resolvers | Zod resolver for react-hook-form

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
}
Reviews are stored in localStorage ('rj-plumbing-reviews') as per requirements.
SEO requires react-helmet for dynamic title/meta injection.
