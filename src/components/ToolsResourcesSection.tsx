import { useState } from 'react';
import { Search, Dna, BookOpen, Heart, Scale, Headphones, GraduationCap } from 'lucide-react';

const resources = [
  {
    icon: Dna,
    title: "Search, Reunion and DNA Testing",
    description: "Comprehensive guides and resources for adoptees searching for birth families, navigating reunion processes, and understanding DNA testing options.",
    keywords: "search reunion dna testing birth family"
  },
  {
    icon: BookOpen,
    title: "Research",
    description: "Academic studies, articles, and research papers on intercountry adoption, adoptee experiences, and policy implications.",
    keywords: "research studies academic papers policy"
  },
  {
    icon: Heart,
    title: "Mental Health & Post Adoption Support",
    description: "Distinction between peer support and professional mental health services, including trauma-informed care and adoption-competent therapists.",
    keywords: "mental health therapy support trauma counseling"
  },
  {
    icon: Scale,
    title: "Legal & Rights Information",
    description: "Know your rights as an adoptee, legal resources for citizenship issues, accessing records, and understanding adoption law.",
    keywords: "legal rights citizenship records law"
  },
  {
    icon: Headphones,
    title: "Adoptee Created Resources",
    description: "A global library of podcasts, documentaries, books, music, and art created by and for the adoptee community.",
    keywords: "podcasts documentaries books music art adoptee created"
  },
  {
    icon: GraduationCap,
    title: "For Professionals",
    description: "Resources for teachers, doctors, counselors, and lawyers to better understand and support intercountry adoptees.",
    keywords: "professionals teachers doctors counselors lawyers training"
  }
];

export function ToolsResourcesSection() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.keywords.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-6">Tools & Resources</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Access a comprehensive collection of resources designed specifically 
            for intercountry adoptees, families, and professionals.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search resources by topic or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <div key={index} className="rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex flex-col space-y-1.5 p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <resource.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl leading-none tracking-tight">{resource.title}</h3>
              </div>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground text-center">
                  {resource.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}