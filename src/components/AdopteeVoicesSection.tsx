import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback.tsx';

const adopteeStories = [
  {
    id: 1,
    name: 'Sarah Kim',
    country: '🇰🇷 Korea',
    adoptiveCountry: '🇺🇸 USA',
    theme: 'Identity',
    decade: '1990s',
    lgbtqia: false,
    excerpt:
      'Finding my identity as a Korean adoptee in America and my journey to reconnect with my cultural heritage.',
    image:
      'https://images.unsplash.com/photo-1494790108755-2616b612b526?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
  },
  {
    id: 2,
    name: 'Maria Santos',
    country: '🇨🇴 Colombia',
    adoptiveCountry: '🇸🇪 Sweden',
    theme: 'Reunion',
    decade: '1980s',
    lgbtqia: false,
    excerpt:
      'My emotional journey reuniting with my birth family after 35 years and the complex feelings that followed.',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    id: 3,
    name: 'Alex Chen',
    country: '🇨🇳 China',
    adoptiveCountry: '🇨🇦 Canada',
    theme: 'LGBTQIA+',
    decade: '2000s',
    lgbtqia: true,
    excerpt:
      'Navigating identity as both an adoptee and LGBTQIA+ person, and finding acceptance within multiple communities.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
  },
  {
    id: 4,
    name: 'Priya Sharma',
    country: '🇮🇳 India',
    adoptiveCountry: '🇬🇧 UK',
    theme: 'Legal Issues',
    decade: '1990s',
    lgbtqia: false,
    excerpt:
      'Dealing with citizenship challenges and legal barriers in accessing my adoption records and birth information.',
    image:
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
  },
  {
    id: 5,
    name: 'João Silva',
    country: '🇧🇷 Brazil',
    adoptiveCountry: '🇮🇹 Italy',
    theme: 'Belonging',
    decade: '1970s',
    lgbtqia: false,
    excerpt: 'Struggling with belonging in two cultures and finding peace with my Brazilian-Italian identity.',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    id: 6,
    name: 'Lisa Park',
    country: '🇻🇳 Vietnam',
    adoptiveCountry: '🇦🇺 Australia',
    theme: 'Loss',
    decade: '1980s',
    lgbtqia: false,
    excerpt: 'Processing the grief and loss inherent in adoption while building resilience and hope for the future.',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80',
  },
];

interface CustomSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
}

function CustomSelect({ value, onValueChange, placeholder, options }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='relative'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex h-10 w-48 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
      >
        {value === 'all' ? placeholder : options.find((opt) => opt.value === value)?.label || placeholder}
        <ChevronDown className='h-4 w-4 opacity-50' />
      </button>
      {isOpen && (
        <div className='absolute top-full mt-1 z-50 w-full rounded-md border bg-popover text-popover-foreground shadow-md'>
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onValueChange(option.value);
                setIsOpen(false);
              }}
              className='relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground'
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdopteeVoicesSection() {
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [adoptiveCountryFilter, setAdoptiveCountryFilter] = useState<string>('all');
  const [themeFilter, setThemeFilter] = useState<string>('all');
  const [decadeFilter, setDecadeFilter] = useState<string>('all');
  const [lgbtqiaFilter, setLgbtqiaFilter] = useState<string>('all');

  const filteredStories = adopteeStories.filter((story) => {
    return (
      (countryFilter === 'all' || story.country.includes(countryFilter)) &&
      (adoptiveCountryFilter === 'all' || story.adoptiveCountry.includes(adoptiveCountryFilter)) &&
      (themeFilter === 'all' || story.theme === themeFilter) &&
      (decadeFilter === 'all' || story.decade === decadeFilter) &&
      (lgbtqiaFilter === 'all' || (lgbtqiaFilter === 'true' ? story.lgbtqia : !story.lgbtqia))
    );
  });

  return (
    <section className='py-16'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl lg:text-4xl mb-6'>Adoptee Voices</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto mb-8'>
            Explore authentic stories from intercountry adoptees around the world. Filter by country, theme, or
            experience to find voices that resonate with you.
          </p>
        </div>

        {/* Filters */}
        <div className='mb-8 flex flex-wrap gap-4 justify-center'>
          <CustomSelect
            value={countryFilter}
            onValueChange={setCountryFilter}
            placeholder='📍 Country of Origin'
            options={[
              { value: 'all', label: 'All Countries' },
              { value: 'Korea', label: '🇰🇷 Korea' },
              { value: 'Colombia', label: '🇨🇴 Colombia' },
              { value: 'China', label: '🇨🇳 China' },
              { value: 'India', label: '🇮🇳 India' },
              { value: 'Brazil', label: '🇧🇷 Brazil' },
              { value: 'Vietnam', label: '🇻🇳 Vietnam' },
            ]}
          />

          <CustomSelect
            value={themeFilter}
            onValueChange={setThemeFilter}
            placeholder='📖 Themes'
            options={[
              { value: 'all', label: 'All Themes' },
              { value: 'Identity', label: 'Identity' },
              { value: 'Reunion', label: 'Reunion' },
              { value: 'Belonging', label: 'Belonging' },
              { value: 'Legal Issues', label: 'Legal Issues' },
              { value: 'Loss', label: 'Loss' },
              { value: 'LGBTQIA+', label: 'LGBTQIA+' },
            ]}
          />

          <CustomSelect
            value={decadeFilter}
            onValueChange={setDecadeFilter}
            placeholder='📆 Decade Adopted'
            options={[
              { value: 'all', label: 'All Decades' },
              { value: '1970s', label: '1970s' },
              { value: '1980s', label: '1980s' },
              { value: '1990s', label: '1990s' },
              { value: '2000s', label: '2000s' },
              { value: '2010s', label: '2010s' },
            ]}
          />

          <CustomSelect
            value={lgbtqiaFilter}
            onValueChange={setLgbtqiaFilter}
            placeholder='🏳️‍🌈 LGBTQIA+'
            options={[
              { value: 'all', label: 'All Stories' },
              { value: 'true', label: 'LGBTQIA+ Stories' },
            ]}
          />
        </div>

        {/* Stories Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
          {filteredStories.map((story) => (
            <div
              key={story.id}
              className='rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow'
            >
              <div className='aspect-video relative'>
                <ImageWithFallback
                  src={story.image}
                  alt={story.name}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex flex-col space-y-1.5 p-6 pb-3'>
                <div className='flex items-center justify-between mb-2'>
                  <h3 className='text-2xl leading-none tracking-tight'>{story.name}</h3>
                  <div className='flex gap-1'>
                    <span className='text-sm'>{story.country.split(' ')[0]}</span>
                    <span className='text-sm'>→</span>
                    <span className='text-sm'>{story.adoptiveCountry.split(' ')[0]}</span>
                  </div>
                </div>
                <div className='flex flex-wrap gap-2'>
                  <span className='inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80'>
                    {story.theme}
                  </span>
                  <span className='inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground'>
                    {story.decade}
                  </span>
                  {story.lgbtqia && (
                    <span className='inline-flex items-center rounded-full px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 text-white'>
                      🏳️‍🌈 LGBTQIA+
                    </span>
                  )}
                </div>
              </div>
              <div className='p-6 pt-0'>
                <p className='text-sm text-muted-foreground line-clamp-3'>{story.excerpt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center'>
          <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8'>
            Read More Stories
          </button>
        </div>
      </div>
    </section>
  );
}
