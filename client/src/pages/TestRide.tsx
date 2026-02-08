import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import toast from 'react-hot-toast';

const TestRide = () => {
  const [searchParams] = useSearchParams();
  const scooterId = searchParams.get('scooterId');
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [scooters, setScooters] = useState<any[]>([]);
  const [selectedScooter, setSelectedScooter] = useState(scooterId || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to book a test ride');
      navigate('/login');
      return;
    }
    fetchScooters();
  }, []);

  const fetchScooters = async () => {
    try {
      const response = await api.get('/scooters');
      setScooters(response.data.data.scooters || []);
    } catch (error) {
      console.error('Error fetching scooters:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedScooter || !date || !time) {
      toast.error('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      await api.post('/test-rides', {
        scooterId: selectedScooter,
        date,
        time,
        notes,
      });
      toast.success('Test ride booked successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to book test ride');
    } finally {
      setLoading(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Book a Test Ride</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Test Ride Booking</CardTitle>
            <CardDescription>
              Experience the power and performance of Bajaj scooters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="scooter">Select Scooter *</Label>
                <select
                  id="scooter"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                  value={selectedScooter}
                  onChange={(e) => setSelectedScooter(e.target.value)}
                  required
                >
                  <option value="">Choose a scooter</option>
                  {scooters.map((scooter) => (
                    <option key={scooter._id} value={scooter._id}>
                      {scooter.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="date">Preferred Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={minDate}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="time">Preferred Time *</Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  type="text"
                  value="Ramani Bajaj, Gondia, Maharashtra"
                  disabled
                  className="mt-2 bg-gray-100"
                />
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                  placeholder="Any special requirements or questions..."
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Booking...' : 'Book Test Ride'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestRide;

