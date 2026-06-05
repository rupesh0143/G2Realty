const { getConnection } = require('../lib/postgresql');

class Contact {
  static async findAll() {
    const pool = await getConnection();
    const request = pool.request();
    const result = await request.query(
      'SELECT * FROM contacts ORDER BY created_at DESC'
    );
    return result.recordset.map(this.mapToObject);
  }

  static async findById(id) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    const result = await request.query(
      'SELECT * FROM contacts WHERE id = @id'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  static async create(contactData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('name', contactData.name);
    request.input('email', contactData.email);
    request.input('phone', contactData.phone);
    request.input('project', contactData.project);
    request.input('subject', contactData.subject);
    request.input('message', contactData.message);
    request.input('status', contactData.status || 'new');
    
    const result = await request.query(
      `INSERT INTO contacts (name, email, phone, project, subject, message, status)
       OUTPUT INSERTED.*
       VALUES (@name, @email, @phone, @project, @subject, @message, @status)`
    );
    return this.mapToObject(result.recordset[0]);
  }

  static async update(id, contactData) {
    const pool = await getConnection();
    const request = pool.request();
    request.input('id', id);
    request.input('name', contactData.name);
    request.input('email', contactData.email);
    request.input('phone', contactData.phone);
    request.input('project', contactData.project);
    request.input('subject', contactData.subject);
    request.input('message', contactData.message);
    request.input('status', contactData.status);
    
    const result = await request.query(
      `UPDATE contacts 
       SET name = @name, email = @email, phone = @phone, project = @project, 
           subject = @subject, message = @message, status = @status,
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
      'DELETE FROM contacts OUTPUT DELETED.* WHERE id = @id'
    );
    return result.recordset.length > 0 ? this.mapToObject(result.recordset[0]) : null;
  }

  // Map database row to object with consistent property names
  static mapToObject(row) {
    return {
      _id: row.id,
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      project: row.project,
      subject: row.subject,
      message: row.message,
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }
}

module.exports = Contact; 