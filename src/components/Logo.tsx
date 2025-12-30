import { ImageWithFallback } from './ImageWithFallback.tsx';

export function Logo() {
  return (
    <ImageWithFallback
      src='https://res.cloudinary.com/asianna/image/upload/v1754869535/icav.svg'
      alt='ICAV Logo'
      className='w-24 h-24'
    />
  );
}
