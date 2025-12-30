import { Search, Book, Users } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback.tsx';

export function HeroSection() {
  return (
    <section className='relative text-white'>
      {/* Background overlay */}
      <div className='absolute inset-0 bg-black/30'></div>

      {/* Background image */}
      <div className='absolute inset-0'>
        <ImageWithFallback
          src='/images/Embrace.png'
          alt='Mosaic spiral representing intercountry adoption journey - Embrace the lifelong path'
          className='w-full h-full object-cover'
        />
      </div>

      <div className='relative container mx-auto px-8 md:px-16 lg:px-8 py-20 lg:py-40'>
        <div className='max-w-4xl'>
          <h1 className='text-4xl lg:text-6xl mb-6 leading-tight'>Connecting Intercountry Adoptees Worldwide</h1>
          <p className='text-xl lg:text-2xl mb-8 text-gray-200 max-w-2xl'>
            Explore real stories, access resources, and join the movement for adoptee rights.
          </p>

          {/* CTA Buttons */}
          <div className='flex flex-col sm:flex-row gap-4'>
            <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 bg-white text-black hover:bg-gray-100'>
              <Search className='w-5 h-5 mr-2' />
              Browse Adoptee Stories
            </button>
            <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md border border-white text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-white hover:text-black h-11 px-8'>
              <Book className='w-5 h-5 mr-2' />
              Find Resources
            </button>
            <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md border border-white text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-white hover:text-black h-11 px-8'>
              <Users className='w-5 h-5 mr-2' />
              Join Our Community
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
