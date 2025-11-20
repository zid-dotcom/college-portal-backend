// models/Teacher.js
const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  employeeId: { type: String, unique: true, index: true },
  subject:  { type: String },            // primary subject
  email:    { type: String, lowercase: true },
  phone:    { type: String },
 
}, { timestamps: true });

module.exports = mongoose.model('Teacher', teacherSchema);
