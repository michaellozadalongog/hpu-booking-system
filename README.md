# 🚀 HPU Booking System - Quick Start Guide

## What You Have

A complete, production-ready booking system with:
- ✅ **Booking Page** - Students/staff book interviews
- ✅ **Admin Dashboard** - You manage all bookings
- ✅ **Backend API** - Node.js/Express server
- ✅ **Database** - MongoDB for storing bookings
- ✅ **Real-time Updates** - Dashboard auto-refreshes

## Prerequisites

Before starting, make sure you have:
1. **Node.js & npm** - Download from https://nodejs.org (v16+)
2. **MongoDB** - Either local or MongoDB Atlas (free cloud option)
3. **Git** (optional, for version control)

## Setup Instructions

### Step 1: Install Dependencies

```bash
cd hpu-booking-system
npm install
```

This installs:
- `express` - Web server
- `mongoose` - MongoDB connection
- `cors` - Cross-origin requests
- `dotenv` - Environment variables

### Step 2: Create Environment File

Create a `.env` file in the root folder:

```bash
cp .env.example .env
```

Then edit `.env` with your MongoDB connection:

**Option A: MongoDB Atlas (Cloud - FREE)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Click "Connect" and copy connection string
5. Paste into .env as MONGODB_URI

**Option B: Local MongoDB**
If you have MongoDB installed locally:
```
MONGODB_URI=mongodb://localhost:27017/HPUBookings
```

### Step 3: Start Backend Server

```bash
npm start
```

You should see:
```
✓ Connected to MongoDB
🚀 HPU Booking System Server
📍 Running on http://localhost:5000
📊 API: http://localhost:5000/api/bookings
💚 Health: http://localhost:5000/health
```

### Step 4: Set Up Frontend (In New Terminal)

```bash
# Create React app
npx create-react-app frontend
cd frontend
npm install lucide-react axios

# Copy the App.jsx file you have to src/App.jsx
# Replace the default App.jsx with the one provided

npm start
```

React will open at http://localhost:3000

## Testing the System

### Test Booking Flow
1. Go to http://localhost:3000
2. Click "📹 Booking" tab
3. Fill out the booking form
4. Submit
5. You should see "Booking Confirmed!"

### Check Admin Dashboard
1. Go to http://localhost:3000
2. Click "📊 Admin" tab
3. You should see your booking in the table
4. Try marking it as "Filmed" or "Published"

### Verify Data in MongoDB
1. Go to MongoDB Atlas (if using cloud)
2. Browse collections → Bookings
3. You should see your test booking

## File Structure

```
hpu-booking-system/
├── server.js              # Backend server
├── package.json           # Dependencies
├── .env                   # Configuration (keep private!)
├── .env.example          # Template for .env
├── App.jsx               # React frontend (both pages in one file)
├── frontend/             # Full React app (after npx create-react-app)
│   ├── src/
│   │   ├── App.jsx      # Replace with our App.jsx
│   │   └── index.js
│   └── package.json
└── README.md             # This file
```

## API Endpoints

### Get All Bookings
```
GET http://localhost:5000/api/bookings
```

### Create New Booking
```
POST http://localhost:5000/api/bookings
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@hpu.edu",
  "phone": "(808) 555-1234",
  "type": "testimonial",
  "major": "Communications",
  "date": "May 15",
  "time": "2:00 PM"
}
```

### Update Booking
```
PUT http://localhost:5000/api/bookings/:id
Content-Type: application/json

{
  "filmed": true,
  "status": "confirmed"
}
```

### Delete Booking
```
DELETE http://localhost:5000/api/bookings/:id
```

## Troubleshooting

### Error: "Cannot connect to MongoDB"
- Check .env file has correct MONGODB_URI
- If using MongoDB Atlas, whitelist your IP: https://www.mongodb.com/docs/atlas/security/ip-access-list/
- Make sure cluster is running

### Error: "Port 5000 already in use"
Change PORT in .env to 5001, 5002, etc.

### React won't start
- Make sure you're in the `frontend` folder
- Run `npm install` to install dependencies
- Delete `node_modules` and reinstall if issues persist

### CORS errors in browser console
Make sure CORS is enabled in server.js (it is by default)

## Next Steps

1. **Test locally** - Follow the testing steps above
2. **Deploy backend** - Use Vercel, Heroku, or Railway
3. **Deploy frontend** - Use Vercel or Netlify
4. **Share booking link** - Send to students/staff
5. **Monitor bookings** - Use admin dashboard

## Deploying to Production

### Backend on Vercel (FREE)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add MONGODB_URI as environment variable
5. Deploy!

### Frontend on Vercel (FREE)
1. Go to https://vercel.com
2. Import your `frontend` folder
3. Add REACT_APP_API_URL environment variable (points to your backend)
4. Deploy!

## Need Help?

- Backend issues? Check server.js logs
- Frontend issues? Check browser console (F12)
- Database issues? Check MongoDB Atlas dashboard
- API not working? Test with http://localhost:5000/health

## Important Notes

⚠️ **Never commit .env file to GitHub!**
- It contains sensitive credentials
- Add `.env` to `.gitignore`

⚠️ **MongoDB Atlas:**
- Free tier has some limits
- Enough for an MVP/testing
- Upgrade anytime as you scale

⚠️ **Local MongoDB:**
- Only works on your computer
- Others can't access it
- Use MongoDB Atlas for production

## Good Luck! 🚀

You now have everything to:
- ✅ Run locally and test
- ✅ Manage bookings
- ✅ Deploy to production
- ✅ Share with students/staff

Questions? Check the Implementation Guide we provided!