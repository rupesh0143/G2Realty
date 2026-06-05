-- FRESH DATABASE SETUP SCRIPT
-- This script completely recreates the database with all 17 properties
-- Run this to get a clean, fresh database with proper indexing

-- Step 1: Drop existing tables (if they exist)
DROP TABLE IF EXISTS deals CASCADE;
DROP TABLE IF EXISTS auth CASCADE;

-- Step 2: Create deals table with proper constraints
CREATE TABLE deals (
    id SERIAL PRIMARY KEY,
    property_img VARCHAR(500) NOT NULL,
    property_status VARCHAR(50) NOT NULL CHECK (property_status IN ('Buy','Sale','Rent','Lease')),
    property_name VARCHAR(255) NOT NULL,
    property_listing_date VARCHAR(50) NOT NULL,
    property_amount VARCHAR(100) NOT NULL,
    property_address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Create auth table
CREATE TABLE auth (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 4: Insert all 17 properties
INSERT INTO deals (property_img, property_status, property_name, property_listing_date, property_amount, property_address) VALUES
('/images/properties/g1.jpg', 'Sale', 'Modern 3-Bedroom Apartment', '2024-01-15', '$450,000', '123 Main Street, Downtown, City'),
('/images/properties/g2.jpg', 'Rent', 'Luxury 2-Bedroom Condo', '2024-01-20', '$2,500/month', '456 Oak Avenue, Uptown, City'),
('/images/properties/g3.jpg', 'Lease', 'Commercial Office Space', '2024-01-25', '$5,000/month', '789 Business District, Downtown, City'),
('/images/properties/g4.jpg', 'Sale', 'Family Home with Garden', '2024-02-01', '$750,000', '321 Elm Street, Suburbs, City'),
('/images/properties/g5.jpg', 'Rent', 'Studio Apartment', '2024-02-05', '$1,200/month', '654 Pine Street, Downtown, City'),
('/images/properties/g6.jpg', 'Lease', 'Retail Space', '2024-02-10', '$3,500/month', '987 Shopping Center, Mall Area, City'),
('/images/properties/g7.jpg', 'Sale', 'Penthouse Suite', '2024-02-15', '$1,200,000', '147 Luxury Tower, Downtown, City'),
('/images/properties/g8.jpg', 'Rent', 'Townhouse', '2024-02-20', '$3,800/month', '258 Townhouse Lane, Suburbs, City'),
('/images/properties/g9.jpg', 'Buy', 'Investment Property', '2024-02-25', '$850,000', '369 Investment Drive, Business District, City'),
('/images/properties/g10.jpg', 'Sale', 'Waterfront Villa', '2024-03-01', '$2,500,000', '741 Beach Road, Waterfront, City'),
('/images/properties/g11.jpg', 'Rent', 'Executive Apartment', '2024-03-05', '$4,200/month', '852 Executive Plaza, Corporate Area, City'),
('/images/properties/g12.jpg', 'Lease', 'Warehouse Space', '2024-03-10', '$8,500/month', '963 Industrial Park, Manufacturing Zone, City'),
('/images/properties/g13.jpg', 'Sale', 'Historic Mansion', '2024-03-15', '$3,800,000', '159 Heritage Lane, Historic District, City'),
('/images/properties/g14.jpg', 'Rent', 'Student Housing', '2024-03-20', '$800/month', '753 University Street, Campus Area, City'),
('/images/properties/g15.jpg', 'Lease', 'Medical Office', '2024-03-25', '$6,200/month', '456 Medical Center, Healthcare District, City'),
('/images/properties/g16.jpg', 'Buy', 'Development Land', '2024-03-30', '$1,500,000', '789 Development Avenue, Growth Area, City'),
('/images/properties/g17.jpg', 'Sale', 'Luxury Penthouse', '2024-04-01', '$4,200,000', '951 Sky Tower, Luxury District, City');

-- Step 5: Create indexes for better performance
CREATE INDEX idx_deals_property_status ON deals(property_status);
CREATE INDEX idx_deals_created_at ON deals(created_at);
CREATE INDEX idx_deals_property_name ON deals(property_name);
CREATE INDEX idx_deals_property_amount ON deals(property_amount);
CREATE INDEX idx_deals_listing_date ON deals(property_listing_date);

-- Step 6: Create composite indexes for common queries
CREATE INDEX idx_deals_status_created ON deals(property_status, created_at);
CREATE INDEX idx_deals_status_amount ON deals(property_status, property_amount);

-- Step 7: Verify the setup
SELECT 'Database setup completed successfully!' as status;

-- Step 8: Show property count by status
SELECT 
    property_status,
    COUNT(*) as count
FROM deals 
GROUP BY property_status 
ORDER BY property_status;

-- Step 9: Show total count
SELECT COUNT(*) as total_properties FROM deals;

-- Step 10: Show table structure
\d deals; 