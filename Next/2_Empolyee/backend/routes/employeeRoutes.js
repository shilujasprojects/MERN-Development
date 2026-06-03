import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();


// CREATE
router.post("/", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.json(emp);
});


// READ ALL
router.get("/", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});


// READ SINGLE
router.get("/:id", async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  res.json(emp);
});


// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});


// DELETE
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

export default router;