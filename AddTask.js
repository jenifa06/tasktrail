import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Check token
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first!");
      navigate("/login");
      return;
    }

    // ✅ Get user info from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?.id) {
      alert("User data not found. Please log in again.");
      navigate("/login");
      return;
    }

    try {
      // ✅ Send request to backend
      await axios.post(
        "http://localhost:5000/api/tasks",
        {
          name: title,
          description,
          assignedTo: user.id, // ✅ using `id` (matches backend)
          priority,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Task added successfully!");
      navigate("/tasks");
    } catch (err) {
      console.error("❌ Add task error:", err);
      alert(err.response?.data?.message || "Failed to add task");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Add Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Priority</label>
          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
