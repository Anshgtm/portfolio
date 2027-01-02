export const siteName = 'WiseBuild';
export const contactEmail = 'wisebuild.dev@gmail.com';
export const contactWhatsApp = '918950839323';
export const siteDescription = 'A two-person web studio building distinctive storefronts, brand websites and interactive web apps.';
export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

export const projects = [
  {
    id: 'solen', name: 'SOLEN', type: 'Fashion storefront', alt: 'SOLEN clothing storefront',
    url: 'https://solen-clo.vercel.app/', cloudinaryId: process.env.CLOUDINARY_SOLEN_ID,
  },
  {
    id: 'metro', name: 'Delhi Metro', type: 'Interactive web app', alt: 'Delhi Metro Route Planner interface',
    url: 'https://delhi-metro-route-planner.pages.dev/', cloudinaryId: process.env.CLOUDINARY_METRO_ID,
  },
  {
    id: 'kiln', name: 'Kiln & Crema', type: 'Hospitality website', alt: 'Kiln and Crema café website',
    url: 'https://kiln-and-crema.vercel.app/', cloudinaryId: process.env.CLOUDINARY_KILN_ID,
  },
  {
    id: 'repomentor', name: 'RepoMentor', type: 'AI developer tool', alt: 'RepoMentor codebase analysis interface',
    url: 'https://repomentor-nu.vercel.app/', cloudinaryId: process.env.CLOUDINARY_REPOMENTOR_ID,
    image: '/repomentor-1440.jpg',
  },
] as const;

export type Project = (typeof projects)[number];
