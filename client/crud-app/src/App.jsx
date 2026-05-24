import React from "react";
import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/Auth/LoginPage";
import SignUpPage from "./pages/Auth/SignUpPage";
import BasicTable from "./pages/BasicTable";
import CreateUser from "./components/CreateUser";
import UpdateUser from "./components/UpdateUser";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/loginPage",
          element: <LoginPage />,
        },
        {
          path: "/signUpPage",
          element: <SignUpPage />,
        },
        {
          path: "/basicTable",
          element: <BasicTable />,
        },
        {
          path: "/createUser",
          element: <CreateUser />,
        },
        {
          path: "/updateUser/:id",
          element: <UpdateUser />,
        },
      ],
    },
  ]);
  return (
    <main>
      <RouterProvider router={router} />
    </main>
  );
};

export default App;
