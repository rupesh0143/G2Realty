const { getConnection } = require('../lib/postgresql');

class Deal {
  static async findAll() {
    const pool = await getConnection();
    const request = pool.request();
    const result = await request.query(
      'SELECT * FROM deals ORDER BY created_at DESC'
    );
    return result.recordset.map(this.mapToObject);
  }

  static async findById(id) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    const result = await request.query(
      'SELECT * FROM deals WHERE id = @id'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  static async create(dealData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('propertyImg', dealData.propertyImg);
    request.input('propertyStatus', dealData.propertyStatus);
    request.input('propertyType', dealData.propertyType || 'Unit');
    request.input('propertyName', dealData.propertyName);
    request.input('propertyListingDate', dealData.propertyListingDate);
    request.input('propertyAmount', dealData.propertyAmount);
    request.input('propertyAddress', dealData.propertyAddress);
    request.input("reflinkListing", dealData.reflinkListing || null);

    const result = await request.query(
      `INSERT INTO deals (property_img, property_status, property_type, property_name, property_listing_date, property_amount, property_address, reflink_listing)
       OUTPUT INSERTED.*
       VALUES (@propertyImg, @propertyStatus, @propertyType, @propertyName, @propertyListingDate, @propertyAmount, @propertyAddress, @reflinkListing)`,
    );
    return this.mapToObject(result.recordset[0]);
  }

  static async update(id, dealData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    request.input('propertyImg', dealData.propertyImg);
    request.input('propertyStatus', dealData.propertyStatus);
    request.input('propertyType', dealData.propertyType || 'Unit');
    request.input('propertyName', dealData.propertyName);
    request.input('propertyListingDate', dealData.propertyListingDate);
    request.input('propertyAmount', dealData.propertyAmount);
    request.input('propertyAddress', dealData.propertyAddress);
    request.input('reflinkListing', dealData.reflinkListing || null);
    
    const result = await request.query(
      `UPDATE deals 
       SET property_img = @propertyImg, property_status = @propertyStatus, property_type = @propertyType, 
           property_name = @propertyName, property_listing_date = @propertyListingDate, 
           property_amount = @propertyAmount, property_address = @propertyAddress,
           reflink_listing = @reflinkListing,
           updated_at = GETDATE()
       OUTPUT INSERTED.*
       WHERE id = @id`
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  static async delete(id) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    const result = await request.query(
      'DELETE FROM deals OUTPUT DELETED.* WHERE id = @id'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  // Map database row to object with consistent property names
  static mapToObject(row) {
    return {
      _id: row.id,
      id: row.id,
      propertyImg: row.property_img,
      propertyStatus: row.property_status,
      propertyType: row.property_type,
      propertyName: row.property_name,
      propertyListingDate: row.property_listing_date,
      propertyAmount: row.property_amount,
      propertyAddress: row.property_address,
      reflinkListing: row.reflink_listing || null,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }
}

module.exports = Deal; 