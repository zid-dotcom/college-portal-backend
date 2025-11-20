// models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  rollNumber:   { type: String, required: true, unique: true, index: true },
  admissionNo:  { type: String },            // optional
  className:        { type: String, required: true }, // e.g. "10-A" or "B.Tech-3"
  section:      { type: String },            // optional
  email:        { type: String, lowercase: true },
  phone:        { type: String },
  dob:          { type: Date },
  address:      { type: String },
  image: { type: String },
 
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
