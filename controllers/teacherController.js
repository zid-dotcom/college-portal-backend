// controllers/teacherController.js
const mongoose = require('mongoose');
const Teacher = require('../models/Teacher');

exports.createTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.create(req.body);
    res.status(201).json(teacher);
  } catch (err) {
    console.error('createTeacher error:', err);
    res.status(400).json({ error: err.message });
  }
};



exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });
    res.json(teachers);
  } catch (err) {
    console.error('getTeachers error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getTeacher = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid teacher id' });
    }
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
    res.json(teacher);
  } catch (err) {
    console.error('getTeacher error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateTeacher = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid teacher id' });
    }
    const teacher = await Teacher.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
    res.json(teacher);
  } catch (err) {
    console.error('updateTeacher error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTeacher = async (req, res) => {
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid teacher id' });
    }
    const teacher = await Teacher.findByIdAndDelete(id);
    if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
    res.json({ message: 'Teacher deleted' });
  } catch (err) {
    console.error('deleteTeacher error:', err);
    res.status(500).json({ error: err.message });
  }
};
