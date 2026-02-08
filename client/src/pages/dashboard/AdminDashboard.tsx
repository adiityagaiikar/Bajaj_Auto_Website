import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Users, Package, DollarSign, TrendingUp, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

interface DashboardStats {
  stats: {
    totalUsers: number;
    totalOrders: number;
    totalTestRides: number;
    totalScooters: number;
    totalRevenue: number;
    pendingTestRides: number;
    pendingOrders: number;
  };
  monthlySales: Array<{
    _id: number;
    total: number;
    count: number;
  }>;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [scooters, setScooters] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [testRides, setTestRides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, scootersRes, ordersRes, testRidesRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/scooters'),
        api.get('/admin/orders'),
        api.get('/admin/test-rides'),
      ]);

      setStats(statsRes.data.data);
      setScooters(scootersRes.data.data.slice(0, 5));
      setOrders(ordersRes.data.data.slice(0, 5));
      setTestRides(testRidesRes.data.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      await api.put(`/admin/orders/${orderId}`, { status });
      toast.success('Order status updated');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const updateTestRideStatus = async (rideId: string, status: string) => {
    try {
      await api.put(`/admin/test-rides/${rideId}`, { status });
      toast.success('Test ride status updated');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to update test ride status');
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
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.stats.totalOrders}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.stats.totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">Pending Test Rides</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.stats.pendingTestRides}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Orders */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-gray-600">No orders yet</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{order.scooter?.name}</p>
                      <p className="text-sm text-gray-600">Order ID: {order.orderId}</p>
                      <p className="text-sm text-gray-600">Customer: {order.user?.name}</p>
                      <p className="text-sm">Status: {order.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Test Rides */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Recent Test Ride Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {testRides.length === 0 ? (
            <p className="text-gray-600">No test ride requests</p>
          ) : (
            <div className="space-y-4">
              {testRides.map((ride) => (
                <div key={ride._id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{ride.scooter?.name}</p>
                      <p className="text-sm text-gray-600">Customer: {ride.user?.name}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(ride.date).toLocaleDateString()} at {ride.time}
                      </p>
                      <p className="text-sm">Status: {ride.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={ride.status}
                        onChange={(e) => updateTestRideStatus(ride._id, e.target.value)}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scooters Management */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Scooters</CardTitle>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Scooter
          </Button>
        </CardHeader>
        <CardContent>
          {scooters.length === 0 ? (
            <p className="text-gray-600">No scooters</p>
          ) : (
            <div className="space-y-4">
              {scooters.map((scooter) => (
                <div key={scooter._id} className="border rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {scooter.images?.[0]?.url && (
                      <img
                        src={scooter.images[0].url}
                        alt={scooter.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{scooter.name}</p>
                      <p className="text-sm text-gray-600">₹{scooter.price.toLocaleString()}</p>
                      <p className="text-sm">
                        Stock: {scooter.inStock ? 'In Stock' : 'Out of Stock'}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;

