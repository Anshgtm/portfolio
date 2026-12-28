'use client';

import Image, { type ImageLoader, type ImageProps } from 'next/image';

const cloudinaryLoader: ImageLoader = ({ src, width, quality }) => {
  const [cloud, ...path] = src.split('/');
  const publicId = path.map(encodeURIComponent).join('/');
  return `https://res.cloudinary.com/${encodeURIComponent(cloud)}/image/upload/f_auto,q_${quality ?? 90},c_limit,w_${width}/${publicId}`;
};

export function CloudinaryImage(props: ImageProps) {
  return <Image {...props} loader={cloudinaryLoader} />;
}
