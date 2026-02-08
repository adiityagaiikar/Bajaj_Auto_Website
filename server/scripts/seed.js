import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.model.js';
import Scooter from '../models/Scooter.model.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ramani-bajaj';

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create admin user
    const adminEmail = 'admin@ramanibajaj.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (!existingAdmin) {
      const admin = await User.create({
        name: 'Admin User',
        email: adminEmail,
        phone: '9876543210',
        password: 'admin123', // Change this in production!
        role: 'admin',
      });
      console.log('✅ Admin user created:', admin.email);
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create sample scooters
    const sampleScooters = [
      {
        name: 'Bajaj Chetak Electric',
        model: 'Chetak',
        type: 'electric',
        price: 120000,
        description: 'The revolutionary electric scooter from Bajaj. Experience zero-emission riding with premium features and modern design.',
        specifications: {
          batteryCapacity: '3.24 kWh',
          range: '95 km',
          chargingTime: '5 hours',
          topSpeed: '63 km/h',
          power: '4080 W',
          colors: ['White', 'Black', 'Blue'],
        },
        features: [
          'LED Headlight',
          'Digital Instrument Cluster',
          'Regenerative Braking',
          'Mobile App Connectivity',
          'Anti-theft Alarm',
        ],
        inStock: true,
        stockQuantity: 10,
        images: [],
      },
      {
        name: 'Bajaj Pulsar 150',
        model: 'Pulsar 150',
        type: 'petrol',
        price: 95000,
        description: 'The legendary Pulsar 150 with powerful performance and sporty design. Perfect for city commuting and highway cruising.',
        specifications: {
          engine: '149.5 cc',
          power: '14 PS',
          mileage: '50 km/l',
          fuelCapacity: '15 L',
          topSpeed: '100 km/h',
          colors: ['Red', 'Black', 'Blue'],
        },
        features: [
          'Digital Speedometer',
          'LED Tail Light',
          'Disc Brakes',
          'Electric Start',
          'Tubeless Tyres',
        ],
        inStock: true,
        stockQuantity: 15,
        images: [],
      },
      {
        name: 'Bajaj Avenger 160',
        model: 'Avenger 160',
        type: 'petrol',
        price: 110000,
        description: 'Cruise in style with the Bajaj Avenger 160. Comfortable seating position and powerful engine for long rides.',
        specifications: {
          engine: '160 cc',
          power: '15 PS',
          mileage: '45 km/l',
          fuelCapacity: '14 L',
          topSpeed: '110 km/h',
          colors: ['Black', 'Red', 'Silver'],
        },
        features: [
          'Cruiser Design',
          'Comfortable Seating',
          'Digital Console',
          'Alloy Wheels',
          'LED Lighting',
        ],
        inStock: true,
        stockQuantity: 8,
        images: [],
      },
    ];

    for (const scooterData of sampleScooters) {
      const existing = await Scooter.findOne({ name: scooterData.name });
      if (!existing) {
        await Scooter.create(scooterData);
        console.log(`✅ Created scooter: ${scooterData.name}`);
      } else {
        console.log(`ℹ️  Scooter already exists: ${scooterData.name}`);
      }
    }

    console.log('✅ Seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();

