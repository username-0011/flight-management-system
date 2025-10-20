const mongoose = require('mongoose');
const Flight = require('./models/Flight');
require('dotenv').config({ path: './config.env' });

// Sample flight data
const sampleFlights = [
    {
        name: 'Flight AA100',
        origin: 'New York',
        destination: 'Los Angeles',
        price: 299
    },
    {
        name: 'Flight UA200',
        origin: 'Los Angeles',
        destination: 'Chicago',
        price: 349
    },
    {
        name: 'Flight DL300',
        origin: 'Atlanta',
        destination: 'Miami',
        price: 199
    },
    {
        name: 'Flight BA400',
        origin: 'London',
        destination: 'Paris',
        price: 249
    },
    {
        name: 'Flight AF500',
        origin: 'Paris',
        destination: 'Rome',
        price: 189
    },
    {
        name: 'Flight LH600',
        origin: 'Frankfurt',
        destination: 'Barcelona',
        price: 179
    },
    {
        name: 'Flight EK700',
        origin: 'Dubai',
        destination: 'Mumbai',
        price: 399
    },
    {
        name: 'Flight SQ800',
        origin: 'Singapore',
        destination: 'Tokyo',
        price: 599
    }
];


async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flight_management');
        console.log('Connected to MongoDB');

        // Clear existing data
        await Flight.deleteMany({});
        console.log('Cleared existing data');

        // Insert sample flights
        const flights = await Flight.insertMany(sampleFlights);
        console.log(`Inserted ${flights.length} flights`);

        console.log('Database seeded successfully!');
        console.log('\nSample flights added:');
        flights.forEach(flight => {
            console.log(`- ${flight.name} - ${flight.origin} to ${flight.destination} ($${flight.price})`);
        });

    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

// Run the seeder
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase, sampleFlights };
