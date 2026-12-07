const db = require('../config/db');
exports.list = async (_req, res) => {
  const [rows] = await db.query(
    `SELECT b.*,r.route_name,u.name AS driver_name
     FROM buses b LEFT JOIN routes r ON r.id=b.route_id
     LEFT JOIN users u ON u.id=b.driver_id ORDER BY b.id DESC`
  );
  res.json(rows);
};
exports.create = async (req, res) => {
  const { bus_number, registration_number, capacity, route_id, driver_id } = req.body;
  if (!bus_number || !registration_number || !Number.isInteger(Number(capacity)) || Number(capacity) < 1) {
    return res.status(400).json({ message: 'Valid bus number, registration number and capacity are required' });
  }
  try {
    const [r] = await db.query(
      'INSERT INTO buses (bus_number,registration_number,capacity,route_id,driver_id) VALUES (?,?,?,?,?)',
      [bus_number,registration_number,Number(capacity),route_id || null,driver_id || null]
    );
    res.status(201).json({ message: 'Bus created', id: r.insertId });
  } catch (e) {
    res.status(500).json({ message: 'Could not create bus. Check unique numbers and assigned IDs.' });
  }
};
exports.update = async (req, res) => {
  const { bus_number, registration_number, capacity, route_id, driver_id } = req.body;
  const [r] = await db.query(
    `UPDATE buses SET bus_number=?,registration_number=?,capacity=?,route_id=?,driver_id=? WHERE id=?`,
    [bus_number,registration_number,Number(capacity),route_id || null,driver_id || null,req.params.id]
  );
  if (!r.affectedRows) return res.status(404).json({ message: 'Bus not found or unchanged' });
  res.json({ message: 'Bus updated' });
};
exports.remove = async (req, res) => {
  const [r] = await db.query('DELETE FROM buses WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ message: 'Bus not found' });
  res.json({ message: 'Bus deleted' });
};
