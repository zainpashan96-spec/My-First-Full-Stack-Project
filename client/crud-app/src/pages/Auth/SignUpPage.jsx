import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setUser((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const postUser = async () => {
    await axios
      .post("http://localhost:4000/api/signup", user)
      .then((response) => {
        console.log("User is signup successfully");
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    postUser();
    setUser({
      name: "",
      email: "",
      password: "",
    });
    navigate("/loginPage");
  };
  return (
    <div className="container main-container">
      <div className="bg-white px-5 py-4 rounded-[4px]">
        <form action="" onSubmit={handleSubmit}>
          <div className="input-field">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={user.name}
              onChange={handleInputChange}
              placeholder="Enter Your Name"
              className="input-type"
            />
          </div>
          <div className="input-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={user.email}
              onChange={handleInputChange}
              placeholder="Enter Your Email"
              className="input-type"
            />
          </div>
          <div className="input-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={user.password}
              onChange={handleInputChange}
              placeholder="Enter Your Password"
              className="input-type"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 text-[16px] leading-[26px] font-normal text-white bg-p1 px-3 py-2 rounded-[4px]"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
