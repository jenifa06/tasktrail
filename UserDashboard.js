import React, { useEffect, useState } from "react";
import axios from "axios";

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2>User Dashboard</h2>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>{task.title || task.name} - {task.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;
