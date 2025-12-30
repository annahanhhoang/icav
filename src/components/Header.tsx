import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle.tsx';
import { Logo } from './Logo.tsx';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isMobileLanguageDropdownOpen, setIsMobileLanguageDropdownOpen] = useState(false);

  const menuItems = [
    'Home',
    'About ICAV',
    'Adoptee Voices',
    'Resources & Tools',
    'Advocacy & Rights',
    'Media & Events',
    'Get Support',
    'Contact',
  ];

  return (
    <header className='sticky top-0 z-50 w-full bg-background shadow-sm border-b border-border'>
      <div className='container mx-auto px-4 h-24 flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center'>
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav className='hidden lg:flex items-center space-x-8'>
          {menuItems.map((item) => (
            <a
              key={item}
              href='#'
              className='text-foreground hover:text-blue-600 transition-colors'
            >
              {item}
            </a>
          ))}

          {/* Language Toggle */}
          <div className='relative'>
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className='inline-flex items-center justify-center rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
            >
              <Globe className='w-4 h-4 mr-2' />
              EN
            </button>
            {isLanguageDropdownOpen && (
              <div className='absolute right-0 top-full mt-1 w-48 bg-background border border-border rounded-md shadow-lg z-50'>
                <button
                  onClick={() => setIsLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇬🇧 English
                </button>
                <button
                  onClick={() => setIsLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇫🇷 Français
                </button>
                <button
                  onClick={() => setIsLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇪🇸 Español
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />
        </nav>

        {/* Mobile Menu Button */}
        <div className='lg:hidden flex items-center space-x-2'>
          <div className='relative'>
            <button
              onClick={() => setIsMobileLanguageDropdownOpen(!isMobileLanguageDropdownOpen)}
              className='inline-flex items-center justify-center rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
            >
              <Globe className='w-4 h-4' />
            </button>
            {isMobileLanguageDropdownOpen && (
              <div className='absolute right-0 top-full mt-1 w-32 bg-background border border-border rounded-md shadow-lg z-50'>
                <button
                  onClick={() => setIsMobileLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇬🇧 EN
                </button>
                <button
                  onClick={() => setIsMobileLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇫🇷 FR
                </button>
                <button
                  onClick={() => setIsMobileLanguageDropdownOpen(false)}
                  className='block w-full px-4 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground text-foreground'
                >
                  🇪🇸 ESP
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle for Mobile */}
          <ThemeToggle />

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className='inline-flex items-center justify-center rounded-md text-sm ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-3 py-2'
          >
            {isMobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className='lg:hidden bg-background border-t border-border'>
          <nav className='container mx-auto px-4 py-4 space-y-3'>
            {menuItems.map((item) => (
              <a
                key={item}
                href='#'
                className='block text-foreground hover:text-blue-600 transition-colors py-2'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
