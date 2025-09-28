import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root/Root.jsx";
import Home from "./components/Home/Home.jsx";
import Phone from "./components/Phone/Phone.jsx";
import Laptops from "./components/Laptop/Laptops.jsx";
import Users from "./components/Users/Users.jsx";


const usersPromise = fetch('https://www.themealdb.com/api/json/v1/1/categories.php').then(res => res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "Phone", Component: Phone },
      { path: "Laptop", Component: Laptops },
      {
        path: "Users",
        element:<Suspense fallback={<span>Loading....</span>}>
            <Users usersPromise={usersPromise}></Users>
        </Suspense>
        
      },
    ],
  },
  {
    path: "about",
    element: <h1>Fahmida Hafsa</h1>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
