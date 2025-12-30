export function WhoWeAreSection() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl mb-6 text-foreground">Who We Are</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            ICAV is a global platform for intercountry adoptees, founded by adoptees, to share 
            lived experiences, advocate for change, and build community. We empower adoptees 
            to be seen, heard, and valued through connecting voices, sharing resources, and 
            promoting understanding of the intercountry adoption experience.
          </p>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
            Learn More About ICAV
          </button>
        </div>
      </div>
    </section>
  );
}