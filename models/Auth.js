const { getConnection } = require('../lib/postgresql');

class Auth {
  static async findByEmail(email) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('email', email);
    const result = await request.query(
      'SELECT * FROM auth WHERE email = @email'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  static async create(authData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('email', authData.email);
    request.input('password', authData.password);
    request.input('role', authData.role || 'admin');
    
    const result = await request.query(
      `INSERT INTO auth (email, password, role)
       OUTPUT INSERTED.*
       VALUES (@email, @password, @role)`
    );
    return this.mapToObject(result.recordset[0]);
  }

  static async update(id, authData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    request.input('email', authData.email);
    request.input('password', authData.password);
    request.input('role', authData.role);
    
    const result = await request.query(
      `UPDATE auth 
       SET email = @email, password = @password, role = @role, updated_at = GETDATE()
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
      'DELETE FROM auth OUTPUT DELETED.* WHERE id = @id'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  // Map database row to object
  static mapToObject(row) {
    return {
      _id: row.id,
      id: row.id,
      email: row.email,
      password: row.password,
      role: row.role,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }
}

module.exports = Auth; 