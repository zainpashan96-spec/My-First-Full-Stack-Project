import axios from "axios";
import React, { useState } from "react";

const LoginPage = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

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
    try {
      const res = await axios.post("http://localhost:4000/api/login", user);
      const result = await res.data;
      console.log(result.token);
      localStorage.setItem("token", result.token);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    postUser();
    setUser({
      email: "",
      password: "",
    });
  };
  return (
    <div className="container main-container">
      <div className="bg-white px-5 py-4 rounded-[4px]">
        <form action="" onSubmit={handleSubmit}>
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
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
