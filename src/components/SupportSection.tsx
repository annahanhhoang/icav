import { useState } from 'react';
import { Users, UserCheck, MapPin, Search, ChevronDown } from 'lucide-react';

const supportGroups = [
  {
    name: "Korean Adoptee Voices",
    type: "Peer Support",
    location: "Global/Online",
    description: "Support group specifically for Korean adoptees worldwide, offering peer support and cultural connection.",
    contact: "contact@koreanadopteevoices.org",
    languages: ["English", "Korean"]
  },
  {
    name: "Dr. Sarah Thompson - Adoption Therapy",
    type: "Professional",
    location: "New York, USA",
    description: "Licensed therapist specializing in adoption trauma and identity issues for intercountry adoptees.",
    contact: "sthompson@therapyservices.com",
    languages: ["English", "Spanish"]
  },
  {
    name: "Colombian Adoptees Connect",
    type: "Peer Support",
    location: "Netherlands/Online",
    description: "Community for Colombian adoptees in Europe and beyond, focusing on cultural reconnection and support.",
    contact: "connect@colombianadoptees.nl",
    languages: ["English", "Dutch", "Spanish"]
  },
  {
    name: "International Adoption Legal Services",
    type: "Professional",
    location: "London, UK",
    description: "Legal assistance for adoptees seeking citizenship, records access, and other legal matters.",
    contact: "help@adoptionlegal.co.uk",
    languages: ["English", "French"]
  },
  {
    name: "Asian Adoptee Network",
    type: "Peer Support",
    location: "Australia/Online",
    description: "Network supporting Asian adoptees across Australia with mentorship and community events.",
    contact: "network@asianadoptees.au",
    languages: ["English", "Mandarin"]
  },
  {
    name: "Adoption Counseling Center",
    type: "Professional",
    location: "Toronto, Canada",
    description: "Specialized counseling services for adoptees and adoptive families, trauma-informed approach.",
    contact: "info@adoptioncounseling.ca",
    languages: ["English", "French"]
  }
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
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-48 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {value === 'all' ? placeholder : options.find(opt => opt.value === value)?.label || placeholder}
        <ChevronDown className="h-4 w-4 opacity-50" />
      </button>
      {isOpen && (
        <div className="absolute top-full mt-1 z-50 w-full rounded-md border bg-popover text-popover-foreground shadow-md">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onValueChange(option.value);
                setIsOpen(false);
              }}
              className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function SupportSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredGroups = supportGroups.filter(group => {
    return (
      (!searchTerm || group.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
       group.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (locationFilter === 'all' || group.location.toLowerCase().includes(locationFilter.toLowerCase())) &&
      (typeFilter === 'all' || group.type === typeFilter)
    );
  });

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-6">Need Help?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find peer support groups and professional services in our global database. 
            Connect with others who understand your experience or access specialized professional support.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search support groups and professionals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <CustomSelect
              value={typeFilter}
              onValueChange={setTypeFilter}
              placeholder="All Support Types"
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'Peer Support', label: '🧑‍🤝‍🧑 Peer Support' },
                { value: 'Professional', label: '👨‍⚕️ Professional' }
              ]}
            />

            <CustomSelect
              value={locationFilter}
              onValueChange={setLocationFilter}
              placeholder="All Locations"
              options={[
                { value: 'all', label: 'All Locations' },
                { value: 'online', label: '🌐 Online' },
                { value: 'usa', label: '🇺🇸 USA' },
                { value: 'uk', label: '🇬🇧 UK' },
                { value: 'canada', label: '🇨🇦 Canada' },
                { value: 'australia', label: '🇦🇺 Australia' },
                { value: 'netherlands', label: '🇳🇱 Netherlands' }
              ]}
            />
          </div>
        </div>

        {/* Support Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredGroups.map((group, index) => (
            <div key={index} className="rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex flex-col space-y-1.5 p-6 pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    {group.type === 'Peer Support' ? (
                      <Users className="w-5 h-5 text-blue-600 mr-2" />
                    ) : (
                      <UserCheck className="w-5 h-5 text-green-600 mr-2" />
                    )}
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${group.type === 'Peer Support' ? 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80' : 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                      {group.type}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl leading-none tracking-tight">{group.name}</h3>
                <div className="flex items-center text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 mr-1" />
                  {group.location}
                </div>
              </div>
              <div className="p-6 pt-0 space-y-3">
                <p className="text-sm text-muted-foreground">{group.description}</p>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Languages:</p>
                  <div className="flex flex-wrap gap-1">
                    {group.languages.map((lang) => (
                      <span key={lang} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-2">
                  <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-3 w-full">
                    Get Contact Info
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-blue-50 rounded-lg p-8">
          <h3 className="text-2xl mb-4">Don't see what you're looking for?</h3>
          <p className="text-gray-600 mb-6">
            Help us expand our database by suggesting new support groups or professional services.
          </p>
          <div className="space-x-4">
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
              Suggest a Resource
            </button>
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-input bg-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2">
              Get Support Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}