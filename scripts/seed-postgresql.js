const { getConnection, closeConnection } = require('../lib/postgresql');

const sampleDeals = [
  {
    propertyImg: '/images/properties/g1.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Modern 3-Bedroom Apartment',
    propertyListingDate: '2024-01-15',
    propertyAmount: '$450,000',
    propertyAddress: '123 Main Street, Downtown, City'
  },
  {
    propertyImg: '/images/properties/g2.jpg',
    propertyStatus: 'Rent',
    propertyName: 'Luxury 2-Bedroom Condo',
    propertyListingDate: '2024-01-20',
    propertyAmount: '$2,500/month',
    propertyAddress: '456 Oak Avenue, Uptown, City'
  },
  {
    propertyImg: '/images/properties/g3.jpg',
    propertyStatus: 'Lease',
    propertyName: 'Commercial Office Space',
    propertyListingDate: '2024-01-25',
    propertyAmount: '$5,000/month',
    propertyAddress: '789 Business District, Downtown, City'
  },
  {
    propertyImg: '/images/properties/g4.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Family Home with Garden',
    propertyListingDate: '2024-02-01',
    propertyAmount: '$750,000',
    propertyAddress: '321 Elm Street, Suburbs, City'
  },
  {
    propertyImg: '/images/properties/g5.jpg',
    propertyStatus: 'Rent',
    propertyName: 'Studio Apartment',
    propertyListingDate: '2024-02-05',
    propertyAmount: '$1,200/month',
    propertyAddress: '654 Pine Street, Downtown, City'
  },
  {
    propertyImg: '/images/properties/g6.jpg',
    propertyStatus: 'Lease',
    propertyName: 'Retail Space',
    propertyListingDate: '2024-02-10',
    propertyAmount: '$3,500/month',
    propertyAddress: '987 Shopping Center, Mall Area, City'
  },
  {
    propertyImg: '/images/properties/g7.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Penthouse Suite',
    propertyListingDate: '2024-02-15',
    propertyAmount: '$1,200,000',
    propertyAddress: '147 Luxury Tower, Downtown, City'
  },
  {
    propertyImg: '/images/properties/g8.jpg',
    propertyStatus: 'Rent',
    propertyName: 'Townhouse',
    propertyListingDate: '2024-02-20',
    propertyAmount: '$3,800/month',
    propertyAddress: '258 Townhouse Lane, Suburbs, City'
  },
  {
    propertyImg: '/images/properties/g9.jpg',
    propertyStatus: 'Buy',
    propertyName: 'Investment Property',
    propertyListingDate: '2024-02-25',
    propertyAmount: '$850,000',
    propertyAddress: '369 Investment Drive, Business District, City'
  },
  {
    propertyImg: '/images/properties/g10.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Waterfront Villa',
    propertyListingDate: '2024-03-01',
    propertyAmount: '$2,500,000',
    propertyAddress: '741 Beach Road, Waterfront, City'
  },
  {
    propertyImg: '/images/properties/g11.jpg',
    propertyStatus: 'Rent',
    propertyName: 'Executive Apartment',
    propertyListingDate: '2024-03-05',
    propertyAmount: '$4,200/month',
    propertyAddress: '852 Executive Plaza, Corporate Area, City'
  },
  {
    propertyImg: '/images/properties/g12.jpg',
    propertyStatus: 'Lease',
    propertyName: 'Warehouse Space',
    propertyListingDate: '2024-03-10',
    propertyAmount: '$8,500/month',
    propertyAddress: '963 Industrial Park, Manufacturing Zone, City'
  },
  {
    propertyImg: '/images/properties/g13.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Historic Mansion',
    propertyListingDate: '2024-03-15',
    propertyAmount: '$3,800,000',
    propertyAddress: '159 Heritage Lane, Historic District, City'
  },
  {
    propertyImg: '/images/properties/g14.jpg',
    propertyStatus: 'Rent',
    propertyName: 'Student Housing',
    propertyListingDate: '2024-03-20',
    propertyAmount: '$800/month',
    propertyAddress: '753 University Street, Campus Area, City'
  },
  {
    propertyImg: '/images/properties/g15.jpg',
    propertyStatus: 'Lease',
    propertyName: 'Medical Office',
    propertyListingDate: '2024-03-25',
    propertyAmount: '$6,200/month',
    propertyAddress: '456 Medical Center, Healthcare District, City'
  },
  {
    propertyImg: '/images/properties/g16.jpg',
    propertyStatus: 'Buy',
    propertyName: 'Development Land',
    propertyListingDate: '2024-03-30',
    propertyAmount: '$1,500,000',
    propertyAddress: '789 Development Avenue, Growth Area, City'
  },
  {
    propertyImg: '/images/properties/g17.jpg',
    propertyStatus: 'Sale',
    propertyName: 'Luxury Penthouse',
    propertyListingDate: '2024-04-01',
    propertyAmount: '$4,200,000',
    propertyAddress: '951 Sky Tower, Luxury District, City'
  }
];

async function seedDeals() {
  try {
    const pool = await getConnection();
    console.log('🔌 Connected to MSSQL');
    
    // Clear existing deals
    let request = pool.request();
    await request.query('DELETE FROM deals');
    console.log('🗑️ Cleared existing deals');
    
    // Insert new deals
    for (const deal of sampleDeals) {
      request = pool.request();
      request.input('propertyImg', deal.propertyImg);
      request.input('propertyStatus', deal.propertyStatus);
      request.input('propertyName', deal.propertyName);
      request.input('propertyListingDate', deal.propertyListingDate);
      request.input('propertyAmount', deal.propertyAmount);
      request.input('propertyAddress', deal.propertyAddress);
      
      await request.query(
        `INSERT INTO deals (property_img, property_status, property_name, property_listing_date, property_amount, property_address)
         VALUES (@propertyImg, @propertyStatus, @propertyName, @propertyListingDate, @propertyAmount, @propertyAddress)`
      );
    }
    
    console.log(`✅ Inserted ${sampleDeals.length} deals successfully`);
    
    // Verify the data
    request = pool.request();
    const result = await request.query('SELECT * FROM deals ORDER BY created_at DESC');
    console.log('📊 Current deals in database:', result.recordset.length);
    
  } catch (error) {
    console.error('❌ Error seeding deals:', error);
    throw error;
  } finally {
    await closeConnection();
  }
}

seedDeals()
  .then(() => {
    console.log('🎉 Seeding completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  }); 