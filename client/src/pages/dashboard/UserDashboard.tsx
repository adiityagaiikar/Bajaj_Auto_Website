import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Package, FileText, Heart, User } from 'lucide-react';
import toast from 'react-hot-toast';

interface Order {
  _id: string;
  orderId: string;
  scooter: {
    name: string;
    images: Array<{ url: string }>;
  };
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

interface TestRide {
  _id: string;
  scooter: {
    name: string;
    images: Array<{ url: string }>;
  };
  date: string;
  time: string;
  status: string;
}

const UserDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [testRides, setTestRides] = useState<TestRide[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [ordersRes, testRidesRes, profileRes] = await Promise.all([
        api.get('/orders/my-orders'),
        api.get('/test-rides/my-rides'),
        api.get('/user/profile'),
      ]);

      setOrders(ordersRes.data.data || []);
      setTestRides(testRidesRes.data.data || []);
      setWishlist(profileRes.data.data.wishlist || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = async (orderId: string) => {
    try {
      const response = await api.get(`/orders/${orderId}/invoice`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Invoice downloaded');
    } catch (error) {
      toast.error('Failed to download invoice');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      
      {/* User Info */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-semibold">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-semibold">{user?.phone}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="w-5 h-5 mr-2" />
            My Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-gray-600">No orders yet</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {order.scooter.images?.[0]?.url && (
                      <img
                        src={order.scooter.images[0].url}
                        alt={order.scooter.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{order.scooter.name}</p>
                      <p className="text-sm text-gray-600">Order ID: {order.orderId}</p>
                      <p className="text-sm text-gray-600">₹{order.totalAmount.toLocaleString()}</p>
                      <p className="text-sm">
                        Status: <span className="font-semibold">{order.status}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {order.paymentStatus === 'completed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadInvoice(order._id)}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Invoice
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test Rides */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>My Test Rides</CardTitle>
        </CardHeader>
        <CardContent>
          {testRides.length === 0 ? (
            <div>
              <p className="text-gray-600 mb-4">No test rides booked</p>
              <Link to="/test-ride">
                <Button>Book Test Ride</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {testRides.map((ride) => (
                <div key={ride._id} className="border rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    {ride.scooter.images?.[0]?.url && (
                      <img
                        src={ride.scooter.images[0].url}
                        alt={ride.scooter.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{ride.scooter.name}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(ride.date).toLocaleDateString()} at {ride.time}
                      </p>
                      <p className="text-sm">
                        Status: <span className="font-semibold">{ride.status}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Wishlist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Heart className="w-5 h-5 mr-2" />
            Wishlist
          </CardTitle>
        </CardHeader>
        <CardContent>
          {wishlist.length === 0 ? (
            <p className="text-gray-600">No items in wishlist</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {wishlist.map((scooter) => (
                <Link key={scooter._id} to={`/scooters/${scooter.slug}`}>
                  <Card className="hover:shadow-lg transition">
                    <div className="aspect-video bg-gray-200">
                      {scooter.images?.[0]?.url && (
                        <img
                          src={scooter.images[0].url}
                          alt={scooter.name}
                          className="w-full h-full object-cover rounded-t-lg"
                        />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <p className="font-semibold">{scooter.name}</p>
                      <p className="text-primary font-bold">₹{scooter.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDashboard;

