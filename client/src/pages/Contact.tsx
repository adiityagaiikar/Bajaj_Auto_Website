const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
            <p className="text-gray-700 mb-6">
              Have questions or need assistance? We're here to help. Reach out to us through 
              any of the following channels.
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Address</h3>
                <p className="text-gray-700">
                  Ramani Bajaj<br />
                  Gondia, Maharashtra<br />
                  India
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Business Hours</h3>
                <p className="text-gray-700">
                  Monday - Saturday: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Visit Our Showroom</h2>
            <p className="text-gray-700 mb-4">
              Experience our premium collection of Bajaj scooters in person. 
              Our showroom is equipped with the latest models and our expert team 
              is ready to assist you.
            </p>
            <p className="text-gray-700">
              You can also book a test ride online through our website to experience 
              the performance and comfort of our scooters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

