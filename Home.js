import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container mt-5">
      <h1>TaskTrail Dashboard</h1>
      <p>Welcome! Use the buttons below to navigate:</p>
      
      <div className="mt-3">
        <Link to="/tasks" className="btn btn-primary me-2">View Tasks</Link>
        <Link to="/add-task" className="btn btn-success">Add Task</Link>
      </div>
    </div>
  );
};

export default Home;
