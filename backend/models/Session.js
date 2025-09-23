import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  
  // --- NEW FIELD ADDED HERE ---
  manualCode: { type: String, required: true },

  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  classDetails: { type: String, required: true },
  facultyLocation: {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  // This automatically deletes the session document after 10 minutes
  createdAt: { type: Date, default: Date.now, expires: '10m' },
});

const Session = mongoose.model('Session', sessionSchema);
export default Session;