import React, { useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Registation(){         
  const [showPassword, setShowPassword] = useState({});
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
      toast.error("Please fill in all fields!");
      return;
    }
  
 
     

    const data = { name, password };
    fetch("/api/usersignin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if(data.record && data.record._id){
          toast.success("Successfuly Registation")
          navigate("/login"); 
        } else if (data.message){
          toast.error("User Id Already Exist")
        }
      })
  };

  return (
    <>
      <ToastContainer />
      <form onSubmit={handleSubmit}>
        <div className="Signin_container">
          <div className="Signin_div">
            <h3>Registation</h3>
            <input
              type="text"
              placeholder="Username"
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
            <p className="mt-3">Already have a account ? <Link to={"/login"}>Log in </Link></p>
          </div>
        </div>
      </form>
    </>
  );
}

export default Registation;

