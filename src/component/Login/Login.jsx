import React, { useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";

function Reg() {
  const [showPassword, setShowPassword] = useState({
    password: false,
  });
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!name || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
  
    const loginData = { name, password };
  
    fetch("http://localhost:5001/api/loginuser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("Login successful!");
          navigate("/allproduct"); 
        } else {
          toast.error(data.message);
        }
      })
      .catch((err) => {
        toast.error("An error occurred. Please try again.");
        console.error(err);
      });
  };
  
  return (
    <>
      <ToastContainer />
      <form onSubmit={handleSubmit}>
        <div className="login_container">
          <div className="login_div">
            <h3>Login Form</h3>
            <input
              type="text"
              placeholder="Enter Your Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="password_container">
              <input
                type={showPassword.password ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="password_toggle"
                onClick={() => togglePasswordVisibility("password")}
              >
                {showPassword.password ? <BiShow /> : <BiHide />}
              </span>
            </div>

            <div className="login_buton">
              <button type="submit">Submit</button>
            </div>
               <p className="mt-2 ">Don't have an account ? <Link to={"/"}>register</Link></p>
          </div>
        </div>
      </form>
    </>
  );
}

export default Reg;
