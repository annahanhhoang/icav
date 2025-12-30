import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "ICAV helped me realize I wasn't alone. Finding this community changed my entire perspective on my adoption journey.",
    author: "Sarah, Korean adoptee",
    location: "United States"
  },
  {
    quote: "The community gave me the courage to search for my birth family. The resources and support were invaluable during my reunion.",
    author: "Maria, Colombian adoptee", 
    location: "Sweden"
  },
  {
    quote: "As an adoptive parent, ICAV opened my eyes to the adoptee experience. It's helped me better support my daughter.",
    author: "Jennifer, Adoptive Parent",
    location: "Canada"
  },
  {
    quote: "The professional resources here have been essential for my practice. Understanding the adoptee perspective has made me a better therapist.",
    author: "Dr. Thompson, Therapist",
    location: "United Kingdom"
  },
  {
    quote: "ICAV's advocacy work gives me hope that future generations of adoptees will have better rights and support systems.",
    author: "Alex, Chinese adoptee",
    location: "Australia"
  },
  {
    quote: "The stories shared here helped me process my own complex feelings about identity, loss, and belonging. Thank you for creating this space.",
    author: "Priya, Indian adoptee",
    location: "Germany"
  }
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-6">What Our Community Says</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from adoptees, families, and professionals who have found support 
            and connection through ICAV.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="rounded-lg border bg-card text-card-foreground shadow-lg bg-white">
            <div className="p-8 md:p-12 text-center">
              <blockquote className="text-xl md:text-2xl mb-6 leading-relaxed text-gray-700 italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div className="text-lg">
                <cite className="not-italic font-semibold text-gray-900">
                  {testimonials[currentIndex].author}
                </cite>
                <p className="text-gray-600 mt-1">
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4">
            <button 
              onClick={goToPrevious}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-input bg-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-full w-10 h-10 p-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4">
            <button 
              onClick={goToNext}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-input bg-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-full w-10 h-10 p-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}