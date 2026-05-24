import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateUser = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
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
    let userPost = await axios.post("http://localhost:4000/api/user", user);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    postUser();
    navigate("/basicTable");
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
            <label htmlFor="address">Address</label>
            <input
              type="text"
              name="address"
              id="adress"
              value={user.address}
              onChange={handleInputChange}
              placeholder="Enter Your Address"
              className="input-type"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 text-[16px] leading-[26px] font-normal text-white bg-p1 px-3 py-2 rounded-[4px]"
          >
            Add User
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateUser;
