import React from "react";
import { Link } from "react-router-dom";

const header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-p1">
      <div className="container flex items-center justify-between">
        <Link to="/basicTable">
          <h1 className="h1">React CRUD</h1>
        </Link>
        <div className="flex flex-row items-center gap-4">
          <Link to="/signUpPage">
            <button className="button">Sign Up</button>
          </Link>
          <Link to="/loginPage">
            <button className="button">Login</button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default header;
