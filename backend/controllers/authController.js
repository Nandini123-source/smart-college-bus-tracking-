const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const [rows] = await db.query(
      'SELECT id,name,email,password_hash,role,bus_id,phone FROM users WHERE email=?',
      [String(email).trim().toLowerCase()]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: 'Incorrect email or password' });
    }
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role, bus_id: user.bus_id },
      process.env.JWT_SECRET, { expiresIn: '12h' }
    );
    delete user.password_hash;
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};

exports.me = async (req, res) => {
  const [rows] = await db.query(
    'SELECT id,name,email,role,bus_id,phone FROM users WHERE id=?', [req.user.id]
  );
  if (!rows[0]) return res.status(404).json({ message: 'User not found' });
  res.json({ user: rows[0] });
};
