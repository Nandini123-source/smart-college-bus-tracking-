const db = require('../config/db');

exports.update = async (req, res) => {
  const { bus_id, latitude, longitude, accuracy_m } = req.body;
  const lat = Number(latitude), lng = Number(longitude);
  if (!bus_id || !Number.isFinite(lat) || lat < -90 || lat > 90 ||
      !Number.isFinite(lng) || lng < -180 || lng > 180) {
    return res.status(400).json({ message: 'Valid bus_id, latitude and longitude are required' });
  }
  const [assigned] = await db.query('SELECT id FROM buses WHERE id=? AND driver_id=?', [bus_id, req.user.id]);
  if (!assigned.length) return res.status(403).json({ message: 'You are not assigned to this bus' });
  await db.query(
    'INSERT INTO bus_locations (bus_id,latitude,longitude,accuracy_m) VALUES (?,?,?,?)',
    [bus_id, lat, lng, accuracy_m == null ? null : Number(accuracy_m)]
  );
  res.status(201).json({ message: 'Location received' });
};

exports.latest = async (req, res) => {
  const busId = Number(req.params.busId);
  if (!Number.isInteger(busId)) return res.status(400).json({ message: 'Invalid bus ID' });
  if (req.user.role === 'student') {
    const [assigned] = await db.query('SELECT id FROM users WHERE id=? AND bus_id=?', [req.user.id, busId]);
    if (!assigned.length) return res.status(403).json({ message: 'This bus is not assigned to you' });
  } else if (req.user.role === 'driver') {
    const [assigned] = await db.query('SELECT id FROM buses WHERE id=? AND driver_id=?', [busId, req.user.id]);
    if (!assigned.length) return res.status(403).json({ message: 'This is not your assigned bus' });
  }
  const [rows] = await db.query(
    `SELECT bus_id,latitude,longitude,accuracy_m,recorded_at
     FROM bus_locations WHERE bus_id=? ORDER BY recorded_at DESC,id DESC LIMIT 1`, [busId]
  );
  if (!rows.length) return res.status(404).json({ message: 'No location received for this bus yet' });
  res.json(rows[0]);
};

exports.myBus = async (req, res) => {
  const [rows] = await db.query('SELECT bus_id FROM users WHERE id=?', [req.user.id]);
  if (!rows[0]?.bus_id) return res.status(404).json({ message: 'No bus has been assigned to your account' });
  req.params.busId = String(rows[0].bus_id);
  return exports.latest(req, res);
};
