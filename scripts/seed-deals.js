import mongoose from 'mongoose';
import { dealsData } from '../app/component/deals/DealsData.js';

const MONGODB_URI = 'mongodb://root:root@localhost:27017/g2realty?authSource=admin';

const DealSchema = new mongoose.Schema({
  propertyImg: String,
  propertyStatus: String,
  propertyName: String,
  propertyListingDate: String,
  propertyAmount: String,
  propertyAddress: String
}, {
  timestamps: true
});

const Deal = mongoose.model('Deal', DealSchema, 'deals');

async function seedDeals() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing deals
    await Deal.deleteMany({});
    console.log('Cleared existing deals');

    // Insert new deals
    const result = await Deal.insertMany(dealsData);
    console.log(`Inserted ${result.length} deals successfully`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding deals:', error);
    process.exit(1);
  }
}

seedDeals(); 