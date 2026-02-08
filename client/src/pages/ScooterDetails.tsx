import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface Scooter {
  _id: string;
  name: string;
  price: number;
  type: 'petrol' | 'electric';
  images: Array<{ url: string }>;
  description: string;
  specifications: {
    engine?: string;
    power?: string;
    mileage?: string;
    range?: string;
    topSpeed?: string;
    colors?: string[];
  };
  features: string[];
  inStock: boolean;
}

const ScooterDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchScooter();
  }, [slug]);

  const fetchScooter = async () => {
    try {
      const response = await api.get(`/scooters/${slug}`);
      setScooter(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching scooter:', error);
      setLoading(false);
    }
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }
    navigate(`/checkout?ScooterId=${scooter?._id}`);
  };

  const handleTestRide = () => {
    if (!isAuthenticated) {
      toast.error('Please login to book a test ride');
      navigate('/login');
      return;
    }
    navigate(`/test-ride?ScooterId=${scooter?._id}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!scooter) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Scooter not found</h1>
        <Link to="/scooters">
          <Button>Back to Scooters</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div>
          <div className="aspect-square bg-gray-200 rounded-lg mb-4 overflow-hidden">
            {scooter.images?.[selectedImage]?.url ? (
              <img
                src={scooter.images[selectedImage].url}
                alt={scooter.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Image
              </div>
            )}
          </div>
          {scooter.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {scooter.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded overflow-hidden border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt={`${scooter.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{scooter.name}</h1>
          {scooter.type === 'electric' && (
            <span className="inline-block bg-electric text-white px-3 py-1 rounded text-sm font-semibold mb-4">
              Electric
            </span>
          )}
          <p className="text-3xl font-bold text-primary mb-6">
            ₹{scooter.price.toLocaleString()}
          </p>
          <p className="text-gray-700 mb-6">{scooter.description}</p>
          
          <div className="mb-6">
            <span className={`inline-block px-4 py-2 rounded ${
              scooter.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {scooter.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="flex gap-4 mb-8">
            <Button
              size="lg"
              onClick={handleBuyNow}
              disabled={!scooter.inStock}
              className="flex-1"
            >
              Buy Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleTestRide}
              className="flex-1"
            >
              Book Test Ride
            </Button>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Specifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {scooter.specifications.engine && (
              <div>
                <p className="text-sm text-gray-600">Engine</p>
                <p className="font-semibold">{scooter.specifications.engine}</p>
              </div>
            )}
            {scooter.specifications.power && (
              <div>
                <p className="text-sm text-gray-600">Power</p>
                <p className="font-semibold">{scooter.specifications.power}</p>
              </div>
            )}
            {scooter.specifications.mileage && (
              <div>
                <p className="text-sm text-gray-600">Mileage</p>
                <p className="font-semibold">{scooter.specifications.mileage}</p>
              </div>
            )}
            {scooter.specifications.range && (
              <div>
                <p className="text-sm text-gray-600">Range</p>
                <p className="font-semibold">{scooter.specifications.range}</p>
              </div>
            )}
            {scooter.specifications.topSpeed && (
              <div>
                <p className="text-sm text-gray-600">Top Speed</p>
                <p className="font-semibold">{scooter.specifications.topSpeed}</p>
              </div>
            )}
            {scooter.specifications.colors && scooter.specifications.colors.length > 0 && (
              <div>
                <p className="text-sm text-gray-600">Available Colors</p>
                <p className="font-semibold">{scooter.specifications.colors.join(', ')}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      {scooter.features && scooter.features.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {scooter.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ScooterDetails;

