import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sessionId: { type: String, required: true },
  studentLocation: {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  status: { type: String, enum: ['present', 'out_of_range'], required: true },
  markedAt: { type: Date, default: Date.now },
});

// Prevent a student from marking attendance twice for the same session
attendanceSchema.index({ studentId: 1, sessionId: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;