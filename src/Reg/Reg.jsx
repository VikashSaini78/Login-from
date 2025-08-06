import React, { useState } from 'react';
import { BiHide, BiShow } from "react-icons/bi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Reg() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    const loginData = { name, password };

    fetch("http://localhost:5001/api/reginuser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        toast.success("Registration successful!");
      } else {
        toast.error(data.message || "An error occurred during registration.");
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      toast.error("An error occurred during registration.");
    });
  };

  return (
    <>
      <ToastContainer />
      <form onSubmit={handleSubmit}>
        <div className="login_container">
          <div className="login_div">
            <h3>Registration Form</h3>
            <input
              type="text"
              placeholder="Enter Your Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="password_container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="password_toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <BiShow /> : <BiHide />}
              </span>
            </div>
            <div className="login_buton">
              <button type="submit">Submit</button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default Reg;
