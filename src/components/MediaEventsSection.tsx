import { Newspaper, Mic, Calendar, Play } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback.tsx';

const mediaItems = [
  {
    type: 'Article',
    icon: Newspaper,
    title: "The Guardian: 'Adoptee voices are finally being heard'",
    description: "A feature article highlighting ICAV's work and the growing adoptee rights movement worldwide.",
    date: 'January 15, 2025',
    image:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    type: 'Podcast',
    icon: Mic,
    title: 'Adoptee Voices Podcast: Identity & Belonging',
    description: 'A powerful conversation with three adoptees about navigating identity in multiple cultures.',
    date: 'January 10, 2025',
    image:
      'https://images.unsplash.com/photo-1589903308904-1010c2294adc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    type: 'Documentary',
    icon: Play,
    title: "Finding Home: An Adoptee's Journey",
    description: 'Award-winning documentary following the search and reunion journey of Korean adoptees.',
    date: 'December 2024',
    image:
      'https://images.unsplash.com/photo-1489844097929-c8d5b91c456e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1152&q=80',
  },
];

const upcomingEvents = [
  {
    title: 'Global Adoptee Rights Summit 2025',
    date: 'March 15-17, 2025',
    location: 'Virtual Event',
    description: 'Three-day summit bringing together adoptees, advocates, and policymakers from around the world.',
  },
  {
    title: 'DNA & Search Workshop',
    date: 'February 22, 2025',
    location: 'Online Webinar',
    description: 'Practical workshop on using DNA testing and online tools for birth family searches.',
  },
  {
    title: 'Mental Health for Adoptees Webinar',
    date: 'February 8, 2025',
    location: 'Virtual Event',
    description: 'Expert panel discussion on trauma-informed therapy and adoption-competent mental health care.',
  },
];

export function MediaEventsSection() {
  return (
    <section className='py-16 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl lg:text-4xl mb-6'>Media & Events</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Stay updated with the latest media coverage, podcasts, documentaries, and upcoming events in the
            intercountry adoption community.
          </p>
        </div>

        {/* Media Coverage */}
        <div className='mb-12'>
          <h3 className='text-2xl mb-6 text-center'>Latest Media Coverage</h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {mediaItems.map((item, index) => (
              <div
                key={index}
                className='rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer'
              >
                <div className='aspect-video relative'>
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className='w-full h-full object-cover'
                  />
                  <div className='absolute top-4 left-4'>
                    <span className='inline-flex items-center rounded-full px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-white text-black'>
                      <item.icon className='w-4 h-4 mr-1' />
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className='flex flex-col space-y-1.5 p-6'>
                  <h3 className='text-2xl leading-none tracking-tight line-clamp-2'>{item.title}</h3>
                  <p className='text-sm text-muted-foreground text-gray-500'>{item.date}</p>
                </div>
                <div className='p-6 pt-0'>
                  <p className='text-sm text-muted-foreground line-clamp-3'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className='mb-8'>
          <h3 className='text-2xl mb-6 text-center'>Upcoming Events</h3>
          <div className='space-y-4 max-w-4xl mx-auto'>
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className='rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow'
              >
                <div className='p-6'>
                  <div className='flex flex-col md:flex-row md:items-center justify-between'>
                    <div className='flex-1'>
                      <h4 className='text-xl mb-2'>{event.title}</h4>
                      <div className='flex flex-col md:flex-row md:items-center gap-2 mb-3'>
                        <div className='flex items-center text-gray-600'>
                          <Calendar className='w-4 h-4 mr-1' />
                          {event.date}
                        </div>
                        <span className='hidden md:inline text-gray-400'>•</span>
                        <span className='text-gray-600'>{event.location}</span>
                      </div>
                      <p className='text-gray-700'>{event.description}</p>
                    </div>
                    <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 mt-4 md:mt-0 md:ml-6'>
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='text-center'>
          <button className='inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8'>
            View Media Library
          </button>
        </div>
      </div>
    </section>
  );
}
