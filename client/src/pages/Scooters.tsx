import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select } from '../components/ui/select';

interface Scooter {
  _id: string;
  name: string;
  slug: string;
  price: number;
  type: 'petrol' | 'electric';
  images: Array<{ url: string }>;
  inStock: boolean;
}

const Scooters = () => {
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    search: '',
  });

  useEffect(() => {
    fetchScooters();
  }, [filters]);

  const fetchScooters = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.type) params.append('type', filters.type);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.search) params.append('search', filters.search);

      const response = await api.get(`/scooters?${params.toString()}`);
      setScooters(response.data.data.scooters || []);
    } catch (error) {
      console.error('Error fetching scooters:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Our Scooters</h1>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search scooters..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="petrol">Petrol</option>
            <option value="electric">Electric</option>
          </select>
          <Input
            type="number"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
        </div>
      </div>

      {/* Scooters Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : scooters.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No scooters found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scooters.map((scooter) => (
            <Card key={scooter._id} className="overflow-hidden hover:shadow-lg transition">
              <div className="aspect-video bg-gray-200 relative">
                {scooter.images?.[0]?.url ? (
                  <img
                    src={scooter.images[0].url}
                    alt={scooter.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
                {scooter.type === 'electric' && (
                  <span className="absolute top-2 right-2 bg-electric text-white px-2 py-1 rounded text-xs font-semibold">
                    Electric
                  </span>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{scooter.name}</h3>
                <p className="text-2xl font-bold text-primary mb-4">
                  ₹{scooter.price.toLocaleString()}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${scooter.inStock ? 'text-green-600' : 'text-red-600'}`}>
                    {scooter.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  <Link to={`/scooters/${scooter.slug}`}>
                    <Button size="sm">View Details</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Scooters;

