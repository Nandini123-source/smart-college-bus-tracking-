const db = require('../config/db');
const bcrypt = require('bcryptjs');

exports.list = async (_req, res) => {
  const [rows] = await db.query(
    `SELECT u.id,u.name,u.email,u.role,u.phone,u.roll_number,u.license_number,u.bus_id,b.bus_number
     FROM users u LEFT JOIN buses b ON b.id=u.bus_id ORDER BY u.id DESC`
  );
  res.json(rows);
};

exports.create = async (req, res) => {
  const { name, email, password, role, phone, roll_number, license_number, bus_id } = req.body;
  if (!name || !email || !password || !['student','driver'].includes(role)) {
    return res.status(400).json({ message: 'name, email, password and role (student/driver) are required' });
  }
  if (String(password).length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters' });
  try {
    const hash = await bcrypt.hash(password, 12);
    const [result] = await db.query(
      `INSERT INTO users (name,email,password_hash,role,phone,roll_number,license_number,bus_id)
       VALUES (?,?,?,?,?,?,?,?)`,
      [name, String(email).trim().toLowerCase(), hash, role, phone || null,
       roll_number || null, license_number || null, bus_id || null]
    );
    res.status(201).json({ message: 'User created', id: result.insertId });
  } catch (err) {
  console.error('CREATE USER ERROR:', err);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      message: 'Email or unique value already exists'
    });
  }

  res.status(500).json({
    message: 'Could not create user',
    error: err.message
  });
}
};
