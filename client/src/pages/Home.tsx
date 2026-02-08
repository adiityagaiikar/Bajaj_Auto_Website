import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, Zap, Shield, Award } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Ramani Bajaj
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Official Bajaj Auto Dealership in Gondia, Maharashtra
            </p>
            <p className="text-lg mb-8 text-white/80">
              Your trusted partner for premium two-wheelers. Experience the power, style, and reliability of Bajaj.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/scooters">
                <Button size="lg" variant="secondary" className="text-primary">
                  Explore Scooters
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/test-ride">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Book Test Ride
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Ramani Bajaj?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Authorized Dealer</h3>
                <p className="text-gray-600">
                  Official Bajaj Auto authorized dealership with genuine parts and service
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Warranty & Support</h3>
                <p className="text-gray-600">
                  Comprehensive warranty coverage and expert after-sales support
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Latest Models</h3>
                <p className="text-gray-600">
                  Get the latest Bajaj scooters including the revolutionary Chetak Electric
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Ride?</h2>
          <p className="text-xl mb-8 text-white/90">
            Explore our collection of premium Bajaj scooters and find your perfect ride
          </p>
          <Link to="/scooters">
            <Button size="lg" variant="secondary" className="text-primary">
              View All Scooters
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

