require('dotenv').config();
const mongoose = require('mongoose');
const Experience = require('./models/Experience');
const Promo = require('./models/Promo');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Experience.deleteMany({});
  await Promo.deleteMany({});

  const exps = [
    {
      title: 'Sunset Kayaking at Besant Beach',
      shortDescription: 'Guided kayaking during sunset.',
      longDescription: 'Paddle along calm waters as the sun sets over the Mumbai coastline with a certified instructor guiding you throughout.',
      pricePerPerson: 1200,
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
      ],
      location: 'Mumbai',
      duration: '2 hours',
      slots: [
        { date: new Date(Date.now() + 2 * 24 * 3600 * 1000), time: '16:30 - 18:30', totalSeats: 8, availableSeats: 8 },
        { date: new Date(Date.now() + 3 * 24 * 3600 * 1000), time: '16:30 - 18:30', totalSeats: 8, availableSeats: 8 }
      ]
    },
    {
      title: 'Street Food Walking Tour',
      shortDescription: 'Taste local favorites with a guide.',
      longDescription: '3-hour walking tour visiting iconic stalls and learning local stories about Mumbai’s famous street food scene.',
      pricePerPerson: 800,
      images: [
        'https://images.unsplash.com/photo-1551218808-94e220e084d2',
        'https://images.unsplash.com/photo-1514516889832-6b2b1b5f8f4f'
      ],
      location: 'Mumbai',
      duration: '3 hours',
      slots: [
        { date: new Date(Date.now() + 1 * 24 * 3600 * 1000), time: '11:00 - 14:00', totalSeats: 12, availableSeats: 12 },
        { date: new Date(Date.now() + 4 * 24 * 3600 * 1000), time: '17:00 - 20:00', totalSeats: 12, availableSeats: 12 }
      ]
    },
    {
      title: 'Night Camping under the Stars',
      shortDescription: 'Bonfire, BBQ, and lakeside tents.',
      longDescription: 'Spend the night under a starlit sky at Pawna Lake. Enjoy live music, bonfire, and stargazing with telescopes provided.',
      pricePerPerson: 1800,
      images: [
        'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b',
        'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516'
      ],
      location: 'Pawna Lake',
      duration: 'Overnight',
      slots: [
        { date: new Date(Date.now() + 5 * 24 * 3600 * 1000), time: '18:00 - 09:00', totalSeats: 20, availableSeats: 20 },
        { date: new Date(Date.now() + 7 * 24 * 3600 * 1000), time: '18:00 - 09:00', totalSeats: 20, availableSeats: 20 }
      ]
    },
   
    {
      title: 'Scuba Diving Experience',
      shortDescription: 'Discover underwater life safely.',
      longDescription: 'Beginner-friendly scuba diving session with PADI-certified instructors, including underwater photos and gear.',
      pricePerPerson: 3500,
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
        'https://images.unsplash.com/photo-1552928284-9c5520e2dfde'
      ],
      location: 'Murud Beach',
      duration: '3 hours',
      slots: [
        { date: new Date(Date.now() + 3 * 24 * 3600 * 1000), time: '09:00 - 12:00', totalSeats: 6, availableSeats: 6 },
        { date: new Date(Date.now() + 6 * 24 * 3600 * 1000), time: '13:00 - 16:00', totalSeats: 6, availableSeats: 6 }
      ]
    },
    {
      title: 'Cooking Workshop: Flavors of India',
      shortDescription: 'Learn authentic Indian cooking.',
      longDescription: 'Hands-on cooking class teaching traditional Indian recipes, followed by a group lunch with your creations.',
      pricePerPerson: 1500,
      images: [
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836'
      ],
      location: 'Bandra',
      duration: '2.5 hours',
      slots: [
        { date: new Date(Date.now() + 3 * 24 * 3600 * 1000), time: '10:00 - 12:30', totalSeats: 10, availableSeats: 10 },
        { date: new Date(Date.now() + 5 * 24 * 3600 * 1000), time: '16:00 - 18:30', totalSeats: 10, availableSeats: 10 }
      ]
    },
    {
      title: 'Yoga & Wellness Retreat',
      shortDescription: 'Morning yoga with a sea view.',
      longDescription: 'Relaxing yoga session followed by meditation and healthy breakfast on a serene terrace overlooking the sea.',
      pricePerPerson: 900,
      images: [
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
        'https://images.unsplash.com/photo-1552074285-5e88ef62c66e'
      ],
      location: 'Versova Beach',
      duration: '2 hours',
      slots: [
        { date: new Date(Date.now() + 1 * 24 * 3600 * 1000), time: '07:00 - 09:00', totalSeats: 20, availableSeats: 20 },
        { date: new Date(Date.now() + 2 * 24 * 3600 * 1000), time: '07:00 - 09:00', totalSeats: 20, availableSeats: 20 }
      ]
    }
  ];

  await Experience.insertMany(exps);
  console.log('✅ Seeded experiences');

  const promos = [
    { code: 'SAVE10', type: 'percent', value: 10, expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000) },
    { code: 'FLAT100', type: 'flat', value: 100, expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000) },
    { code: 'WELCOME50', type: 'flat', value: 50, expiresAt: new Date(Date.now() + 60 * 24 * 3600 * 1000) },
    { code: 'DIWALI20', type: 'percent', value: 20, expiresAt: new Date(Date.now() + 15 * 24 * 3600 * 1000) },
  ];

  await Promo.insertMany(promos);
  console.log('✅ Seeded promos');

  await mongoose.disconnect();
  console.log('🎉 Done seeding database!');
}

run().catch((err) => {
  console.error('❌ Seed error:', err);
  mongoose.disconnect();
});
