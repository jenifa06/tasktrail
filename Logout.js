// src/pages/Logout.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user"); // clear saved login data
    alert("You have been logged out!");
    navigate("/login"); // redirect to login
  }, [navigate]);

  return <p>Logging out...</p>;
};

export default Logout;
