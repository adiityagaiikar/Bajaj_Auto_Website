const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">About Ramani Bajaj</h1>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Ramani Bajaj is an authorized Bajaj Auto dealership located in Gondia, Maharashtra. 
              We have been serving customers with premium two-wheelers and exceptional service for years.
            </p>
            <p className="text-gray-700">
              As an official Bajaj Auto dealer, we are committed to providing genuine products, 
              authentic parts, and professional service to all our customers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              Our mission is to make premium two-wheelers accessible to everyone while providing 
              exceptional customer service and support throughout the ownership journey.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Authorized Bajaj Auto dealership</li>
              <li>Genuine parts and accessories</li>
              <li>Expert service and maintenance</li>
              <li>Competitive pricing and financing options</li>
              <li>Warranty coverage on all products</li>
              <li>Convenient online booking and purchase</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Location</h2>
            <p className="text-gray-700">
              <strong>Ramani Bajaj</strong><br />
              Gondia, Maharashtra<br />
              India
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

