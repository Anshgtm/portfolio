import Image from 'next/image';
import type { Project } from '../lib/site';
import { CloudinaryImage } from './cloudinary-image';

export function ProjectImage({ project, sizes, decorative = false, eager = false }: {
  project: Project;
  sizes: string;
  decorative?: boolean;
  eager?: boolean;
}) {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const props = {
    alt: decorative ? '' : project.alt,
    width: 1440,
    height: 810,
    quality: 90,
    sizes,
    loading: eager ? 'eager' as const : 'lazy' as const,
  };

  const fallbackSrc = 'image' in project ? project.image : `/${project.id}-1440.webp`;

  return cloud && project.cloudinaryId
    ? <CloudinaryImage {...props} src={`${cloud}/${project.cloudinaryId}`} />
    : <Image {...props} src={fallbackSrc} />;
}
