
const db = require('../config/db');
exports.list = async (_req, res) => {
  const [rows] = await db.query('SELECT * FROM routes ORDER BY id DESC');
  res.json(rows);
};
exports.create = async (req, res) => {
  const { route_name, start_point, end_point, stops } = req.body;
  if (!route_name || !start_point || !end_point) return res.status(400).json({ message: 'Route name, start and end points are required' });
  const [r] = await db.query('INSERT INTO routes (route_name,start_point,end_point,stops) VALUES (?,?,?,?)',
    [route_name,start_point,end_point,stops || null]);
  res.status(201).json({ message: 'Route created', id: r.insertId });
};


exports.update = async (req, res) => {
  const id = req.params.id;
  const { route_name, start_point, end_point, stops } = req.body;

  if (!route_name || !start_point || !end_point) {
    return res.status(400).json({
      message: 'Please provide all required fields'
    });
  }

  const [result] = await db.query(
    `UPDATE routes
     SET route_name = ?, start_point = ?, end_point = ?, stops = ?
     WHERE id = ?`,
    [route_name, start_point, end_point, stops || null, id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      message: 'Route not found or no changes made'
    });
  }

  res.json({
    message: 'Route updated successfully'
  });
};

exports.delete = async (req, res) => {
  const id = req.params.id;

  const [result] = await db.query(
    'DELETE FROM routes WHERE id = ?',
    [id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({
      message: 'Route not found'
    });
  }

  res.json({
    message: 'Route deleted successfully'
  });
};