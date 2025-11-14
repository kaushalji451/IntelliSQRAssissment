import mongoose from 'mongoose';

// Log schema definition
const logSchema = new mongoose.Schema({
  message: { type: String, required: true },
  stack: { type: String },
  url: { type: String },
  method: { type: String },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model('Log', logSchema);