import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  facultyId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true, 
    unique: true 
  },
  attendanceThreshold: { type: Number, default: 75 },
  lateArrivalCutoff: { type: Number, default: 15 },
  sessionDuration: { type: Number, default: 90 },
  allowLateMarking: { type: Boolean, default: true },
  lateMarkingWindow: { type: Number, default: 30 },
  // Add any other settings from your component here
});

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;