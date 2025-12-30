import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Logo } from './Logo.tsx';

export function Footer() {
  const footerMenu = [
    {
      sectionId: 'quickLinks',
      sectionLabel: 'Quick Links',
      items: [
        { label: 'About ICAV', href: '#' },
        { label: 'Adoptee Stories', href: '#' },
        { label: 'Resources', href: '#' },
        { label: 'Get Support', href: '#' },
        { label: 'Contact', href: 'https://intercountryadopteevoices.com/contact/' },
      ],
    },
    {
      sectionId: 'resources',
      sectionLabel: 'Resources',
      items: [
        {
          label: 'Search & Reunion',
          href: 'https://intercountryadopteevoices.com/post-adoption-support/search-reunion/',
        },
        { label: 'Legal Rights', href: '#' },
        { label: 'Mental Health', href: '#' },
        { label: 'For Professionals', href: '#' },
        { label: 'Advocacy', href: '#' },
      ],
    },
    // {
    //   sectionId: 'advocacy',
    //   sectionLabel: 'Advocacy',
    //   items: [
    //     { label: 'Advocacy Resources', href: '#' },
    //     { label: 'Policy Updates', href: '#' },
    //     { label: 'Get Involved', href: '#' },
    //   ],
    // },
  ];

  return (
    <footer className='bg-gray-900 text-white'>
      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Logo and Mission */}
          <div className='lg:col-span-1'>
            <div className='flex items-center space-x-2 mb-4'>
              <Logo />
            </div>
            <p className='text-gray-300 mb-4 leading-relaxed'>
              Empowering intercountry adoptees to be seen, heard, and valued through connection, advocacy, and shared
              experiences.
            </p>
            <div className='flex space-x-4'>
              <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-gray-300 hover:text-white p-2'>
                <Facebook className='w-5 h-5' />
              </button>
              <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-gray-300 hover:text-white p-2'>
                <Instagram className='w-5 h-5' />
              </button>
              <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-gray-300 hover:text-white p-2'>
                <Twitter className='w-5 h-5' />
              </button>
            </div>
          </div>

          {footerMenu.map((section) => (
            <div>
              <h3
                key={section.sectionId}
                className='font-semibold text-lg mb-4'
              >
                {section.sectionLabel}
              </h3>
              <ul className='space-y-2 text-gray-300'>
                {section.items.map((item, index) => (
                  <li key={`footer-${section.sectionId}-item-${index}`}>
                    <a
                      href={item.href}
                      className='hover:text-white transition-colors'
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Signup */}
          <div>
            <h3 className='font-semibold text-lg mb-4'>Stay Connected</h3>
            <p className='text-gray-300 mb-4'>Get updates on new stories, events, and resources.</p>
            <div className='space-y-3'>
              <input
                type='email'
                placeholder='Your email address'
                className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-gray-800 border-gray-700 text-white placeholder-gray-400'
              />
              <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-primary-foreground h-10 px-4 py-2 w-full bg-blue-600 hover:bg-blue-700'>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className='border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm'>
          <div className='flex flex-wrap justify-center md:justify-start space-x-6 mb-4 md:mb-0'>
            <a
              href='#'
              className='hover:text-white transition-colors'
            >
              Terms of Service
            </a>
            <a
              href='#'
              className='hover:text-white transition-colors'
            >
              Privacy Policy
            </a>
            <a
              href='#'
              className='hover:text-white transition-colors'
            >
              Accessibility
            </a>
            <a
              href='#'
              className='hover:text-white transition-colors'
            >
              Sitemap
            </a>
          </div>
          <p>© 2025 ICAV - InterCountry Adoptee Voices. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
