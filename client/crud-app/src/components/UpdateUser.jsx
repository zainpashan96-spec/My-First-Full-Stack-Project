import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const UpdateUser = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
  });
  const navigate = useNavigate();
  const { id } = useParams();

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

  const getSpecificUser = async () => {
    let getUser = await axios
      .get(`http://localhost:4000/api/user/${id}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  useEffect(() => {
    getSpecificUser();
  }, [id]);

  const UpdatePost = async () => {
    const userUpdate = await axios.put(
      `http://localhost:4000/api/update/user/${id}`,
      user,
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    UpdatePost();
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
              id="address"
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
            Update User
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
