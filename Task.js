const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  assignedTo: { type: String, required: true },
  status: { type: String, default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
const fetchTasks = async (query = "") => {
  try {
    const res = await axios.get(`http://localhost:5000/api/tasks?q=${query}`);
    setTasks(res.data); // update state with filtered tasks
  } catch (err) {
    console.error(err);
  }
  const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },        // must match frontend
  description: { type: String },
  status: { type: String, default: "Pending" },
  priority: { type: String, default: "Medium" },
  dueDate: { type: Date },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);

};


