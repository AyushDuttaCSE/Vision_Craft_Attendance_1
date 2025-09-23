import express from 'express';
import { protect } from '../middleware/auth.js';
import Session from '../models/Session.js';
import Attendance from '../models/Attendance.js';
import { haversineDistance } from '../utils/haversine.js';

const router = express.Router();

// Only users with the 'student' role can access this route
router.post('/mark-attendance', protect(['student']), async (req, res) => {
  const { sessionId, location } = req.body;

  try {
    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ message: 'Attendance session not found or has expired.' });
    }
    
    // Check if attendance already marked
    const alreadyMarked = await Attendance.findOne({ studentId: req.user.id, sessionId });
    if (alreadyMarked) {
        return res.status(409).json({ message: 'You have already marked attendance for this session.' });
    }

    const distance = haversineDistance(location, session.facultyLocation);
    const status = distance <= 50 ? 'present' : 'out_of_range';

    if (status === 'out_of_range') {
        return res.status(403).json({ message: `You are too far from the class. Distance: ${Math.round(distance)}m.` });
    }

    await Attendance.create({
      studentId: req.user.id,
      sessionId,
      studentLocation: location,
      status,
    });

    res.status(201).json({ message: 'Attendance marked successfully!', status });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;