const TermsConditions = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto prose prose-lg">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Agreement to Terms</h2>
          <p className="text-gray-700">
            By accessing and using the Ramani Bajaj website, you agree to be bound by 
            these Terms and Conditions. If you do not agree, please do not use our website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Products and Pricing</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>All prices are in Indian Rupees (INR)</li>
            <li>Prices are subject to change without notice</li>
            <li>Product availability is subject to stock</li>
            <li>We reserve the right to refuse or cancel orders</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Orders and Payments</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Orders are subject to acceptance and availability</li>
            <li>Payment must be made through our secure payment gateway</li>
            <li>We accept payments via Razorpay</li>
            <li>All transactions are secure and encrypted</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Warranty and Service</h2>
          <p className="text-gray-700">
            All products come with manufacturer warranty as per Bajaj Auto policies. 
            Warranty terms and conditions apply as specified by the manufacturer.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Test Rides</h2>
          <p className="text-gray-700">
            Test ride bookings are subject to availability and approval. 
            We reserve the right to cancel or reschedule test rides.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="text-gray-700">
            For any questions regarding these Terms & Conditions, please contact us at 
            Ramani Bajaj, Gondia, Maharashtra.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsConditions;

