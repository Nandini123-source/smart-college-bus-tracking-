require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../config/db');

(async () => {
  const name = process.argv[2] || 'College Administrator';
  const email = (process.argv[3] || 'admin@college.edu').toLowerCase();
  const password = process.argv[4] || 'ChangeMe123!';
  if (password.length < 8) {
    console.error('Password must contain at least 8 characters.');
    process.exit(1);
  }
  try {
    const hash = await bcrypt.hash(password, 12);
    await db.query(
      `INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,'admin')`,
      [name, email, hash]
    );
    console.log(`Admin created: ${email}`);
  } catch (err) {
    console.error('Could not create admin:', err.code === 'ER_DUP_ENTRY' ? 'Email already exists.' : err.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
})();
