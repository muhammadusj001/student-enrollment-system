const Student = require("../models/studentModel");

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(String(email || "").trim());
const isDigitsOnly = (phone) => /^\d{10}$/.test(String(phone || "").trim());

exports.getStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    next(error);
  }
};

exports.addStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, status } = req.body;

    if (!name || !email || !phone || !course) {
      return res.status(400).json({ message: "Name, email, phone, and course are required" });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Email is invalid" });
    }
    if (!isDigitsOnly(phone)) {
      return res.status(400).json({ message: "Phone must contain exactly 10 digits" });
    }

    const student = new Student({ name, email, phone, course, status });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, status } = req.body;

    if (email && !isValidEmail(email)) {
      return res.status(400).json({ message: "Email is invalid" });
    }
    if (phone && !isDigitsOnly(phone)) {
      return res.status(400).json({ message: "Phone must contain exactly 10 digits" });
    }

    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, course, status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted" });
  } catch (error) {
    next(error);
  }
};
