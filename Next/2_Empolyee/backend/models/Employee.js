import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  position: String,
});

export default mongoose.model("Employee", employeeSchema);