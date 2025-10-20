# Flight Management System

A simple and intuitive web application for managing flight information built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- **Flight Management**: Add, edit, delete, and view all flights
- **Flight Search**: Search flights by route and date
- **Real-time Updates**: Live seat availability and pricing
- **Responsive Design**: Modern, mobile-friendly interface
- **No Authentication Required**: Simple and straightforward to use

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with modern design principles

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** (optional but recommended) - [Download here](https://www.mongodb.com/products/compass)

## Installation & Setup

### 1. Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd flight-management-system

# Or simply download and extract the project files
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

#### Option A: Using MongoDB Compass (Recommended for beginners)

1. Install and open MongoDB Compass
2. Connect to your local MongoDB instance (usually `mongodb://localhost:27017`)
3. Create a new database named `flight_management`
4. The application will automatically create the necessary collections

#### Option B: Using MongoDB Shell

```bash
# Start MongoDB service
mongod

# In a new terminal, connect to MongoDB
mongo

# Create the database
use flight_management
```

### 4. Environment Configuration

The application uses a `config.env` file for environment variables. The default configuration should work for local development:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/flight_management
NODE_ENV=development
```

### 5. Seed Sample Data (Optional)

To populate the database with sample flights:

```bash
node seedData.js
```

This will create 8 sample flights with different routes and times.

### 6. Start the Application

```bash
# Development mode (with auto-restart)
npm run dev

# Or production mode
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
flight-management-system/
├── models/                 # Database models
│   └── Flight.js          # Flight schema
├── routes/                 # API routes
│   └── flights.js         # Flight management endpoints
├── public/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styles
│   └── script.js          # JavaScript functionality
├── server.js              # Main server file
├── seedData.js            # Database seeder
├── package.json           # Dependencies and scripts
├── config.env             # Environment variables
└── README.md              # This file
```

## API Endpoints

### Flights
- `GET /api/flights` - Get all flights (with filtering)
- `GET /api/flights/:id` - Get flight by ID
- `POST /api/flights` - Create new flight
- `PUT /api/flights/:id` - Update flight
- `DELETE /api/flights/:id` - Delete flight
- `GET /api/flights/search/route` - Search flights by route

## Usage Guide

### Adding Flights
1. Click on "Add Flight" in the navigation
2. Fill in all the required flight details:
   - Flight Number (e.g., AA100)
   - Airline (e.g., American Airlines)
   - Aircraft type (e.g., Boeing 737-800)
   - Departure and arrival airports and cities
   - Departure and arrival times
   - Price and total seats
   - Status (Scheduled, Delayed, Cancelled, Completed)
3. Click "Save Flight"

### Viewing All Flights
1. Click on "All Flights" in the navigation
2. View all flights in a card layout
3. Each flight shows:
   - Flight number and airline
   - Departure and arrival details
   - Duration and price
   - Available seats
   - Status
   - Edit and delete buttons

### Editing Flights
1. Go to "All Flights"
2. Click the "Edit" button on any flight
3. Modify the flight details in the popup form
4. Click "Update Flight"

### Deleting Flights
1. Go to "All Flights"
2. Click the "Delete" button on any flight
3. Confirm the deletion

### Searching Flights
1. Click on "Search Flights" in the navigation
2. Enter search criteria:
   - From city (optional)
   - To city (optional)
   - Date (optional)
3. Click "Search"
4. View filtered results

## Database Schema

### Flights Collection
```javascript
{
  flightNumber: String (unique),
  airline: String,
  departure: {
    airport: String,
    city: String,
    time: Date
  },
  arrival: {
    airport: String,
    city: String,
    time: Date
  },
  duration: Number (minutes),
  price: Number,
  seats: {
    total: Number,
    available: Number
  },
  aircraft: String,
  status: String (scheduled/delayed/cancelled/completed),
  createdAt: Date,
  updatedAt: Date
}
```

## Development

### Adding New Features

1. **Backend**: Add new routes in the `routes/` directory
2. **Frontend**: Update `public/script.js` for new functionality
3. **Styling**: Modify `public/styles.css` for UI changes
4. **Database**: Update models in the `models/` directory

### Testing the API

You can test the API endpoints using tools like:
- **Postman**: Import the API collection
- **curl**: Command-line testing
- **Thunder Client**: VS Code extension

Example API call:
```bash
curl -X GET "http://localhost:3000/api/flights"
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running: `mongod`
   - Check connection string in `config.env`

2. **Port Already in Use**
   - Change PORT in `config.env`
   - Or kill the process using the port: `lsof -ti:3000 | xargs kill`

3. **Module Not Found Errors**
   - Run `npm install` to install dependencies
   - Check Node.js version compatibility

4. **Database Seeding Issues**
   - Ensure MongoDB is running
   - Check database permissions
   - Verify connection string

### Logs and Debugging

- Server logs are displayed in the console
- Check browser console for frontend errors
- Use MongoDB Compass to inspect database data

## Security Considerations

- Input validation on all forms
- CORS enabled for cross-origin requests
- Environment variables for configuration
- No sensitive data stored (no user authentication)

## Future Enhancements

- Flight status updates
- Seat selection interface
- Advanced search filters
- Export flight data
- Flight scheduling calendar
- Email notifications
- Mobile app development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**Happy Flying! ✈️**