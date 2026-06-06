// const { Pool } = require('pg');
const sql = require('mssql');

const dbConfig = {
  user: process.env.NEXT_PUBLIC_DB_USER,
  password: process.env.NEXT_PUBLIC_DB_PASSWORD,
  server: process.env.NEXT_PUBLIC_DB_HOST,
  database: process.env.NEXT_PUBLIC_DB_NAME,
  port: parseInt(process.env.NEXT_PUBLIC_DB_PORT, 10) || 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true,
    enableArithAbort: true,
    requestTimeout: 30000,
  },
  pool: {
    max: 10,
    min: 2,
    idleTimeoutMillis: 60000,
    acquireTimeoutMillis: 30000,
  },
  connectionTimeout: 30000,
};

let pool;

let isConnecting = false;

const getConnection = async () => {
  try {

    if (isConnecting) {
      await new Promise(resolve => setTimeout(resolve, 100));
      return getConnection();
    }

    if (pool && pool.connected && pool.healthy) {
      return pool;
    }

    isConnecting = true;

    if (pool) {
      try {
        await pool.close();
      } catch (e) {
        console.warn('Error closing old pool:', e.message);
      }
      pool = null;
    }

    pool = new sql.ConnectionPool(dbConfig);

    pool.on('error', err => {
      console.error('Database pool error:', err);
      pool = null;
    });

    await pool.connect();
    console.log("MSSQL Database Connected");
    
    isConnecting = false;
    return pool;
  } catch (error) {
    isConnecting = false;
    console.error("Database Connection Error:", error);
    pool = null;
    throw error;
  }
};

const getPool = () => pool;

const closeConnection = async () => {
  if (pool) {
    try {
      await pool.close();
      console.log("Database Connection Closed");
    } catch (error) {
      console.error("Error closing database:", error);
    } finally {
      pool = null;
    }
  }
};

// PostgreSQL connection configuration from environment variables
// const pool = new Pool({
//   user: process.env.NEXT_PUBLIC_DB_USER || 'root',
//   host: process.env.NEXT_PUBLIC_DB_HOST || 'localhost',
//   database: process.env.NEXT_PUBLIC_DB_NAME || 'g2realty',
//   password: process.env.NEXT_PUBLIC_DB_PASSWORD || 'postgres',
//   port: process.env.NEXT_PUBLIC_DB_PORT || 5432,
// });

// Log connection info (without password) for debugging
console.log('🔌 MSSQL Config:', {
  user: process.env.NEXT_PUBLIC_DB_USER || 'root',
  host: process.env.NEXT_PUBLIC_DB_HOST || 'localhost',
  database: process.env.NEXT_PUBLIC_DB_NAME || 'g2realty',
  port: process.env.NEXT_PUBLIC_DB_PORT || 5432
});

// Initialize database tables
async function initializeDatabase() {
  try {
    const pool = await getConnection();
    const request = pool.request();
    
    // Create deals table with DATE type for property_listing_date
    await request.query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[deals]') AND type in (N'U'))
      BEGIN
        CREATE TABLE deals (
          id INT IDENTITY(1,1) PRIMARY KEY,
          property_img VARCHAR(500) NOT NULL,
          property_status VARCHAR(50) NOT NULL CHECK (property_status IN ('Buy','Sale','Rent','Lease')),
          property_name VARCHAR(255) NOT NULL,
          property_listing_date DATE NOT NULL,
          property_amount VARCHAR(100) NOT NULL,
          property_address NVARCHAR(MAX) NOT NULL,
          reflink_listing VARCHAR(1000) NULL,
          created_at DATETIME DEFAULT GETDATE(),
          updated_at DATETIME DEFAULT GETDATE()
        );
      END
    `);

    // Add reflink_listing column if it doesn't exist (migration for existing tables)
    await request.query(`
      IF NOT EXISTS (
        SELECT * FROM sys.columns 
        WHERE object_id = OBJECT_ID(N'[dbo].[deals]') AND name = 'reflink_listing'
      )
      BEGIN
        ALTER TABLE deals ADD reflink_listing VARCHAR(1000) NULL;
      END
    `);

    // Create auth table (for future use)
    await request.query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[auth]') AND type in (N'U'))
      BEGIN
        CREATE TABLE auth (
          id INT IDENTITY(1,1) PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          role VARCHAR(50) DEFAULT 'admin',
          created_at DATETIME DEFAULT GETDATE(),
          updated_at DATETIME DEFAULT GETDATE()
        );
      END
    `);

    // Create contacts table
    await request.query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[contacts]') AND type in (N'U'))
      BEGIN
        CREATE TABLE contacts (
          id INT IDENTITY(1,1) PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(50) NOT NULL,
          project VARCHAR(255),
          subject VARCHAR(255) NOT NULL,
          message NVARCHAR(MAX) NOT NULL,
          status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
          created_at DATETIME DEFAULT GETDATE(),
          updated_at DATETIME DEFAULT GETDATE()
        );
      END
    `);

    console.log('✅ Database tables initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
}

// Initialize on first import
initializeDatabase().catch(console.error);

module.exports = { pool, initializeDatabase,  getConnection, getPool, closeConnection }; 