import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import NotFound from "./pages/NotFound";
// import Home from './components/Home'
import Student from "./components/Student";
import B3 from "./components/B3";
import B4 from "./components/B4";
import PrivateRoute from "./components/PrivateRoute";
import Account from "./components/Account";
import Login from "./components/Login";
import B6 from "./components/B6";
import Teams from "./components/B7/Teams";
import TeamsIndex from "./components/B7/TeamsIndex";
import Team from "./components/B7/Team";

export default function App() {
  const routers = createBrowserRouter([
    // { path:"/",
    //   element:<Home></Home>,
    //   children:[
    //     {
    //       path:"product/:id",
    //       element: <ProductDetail></ProductDetail>
    //     },
    //     {
    //       path:"student/:name",
    //       element: <Student></Student>
    //     },
    //   ]

    // },
    {
      path: "/product/:id",
      element: <ProductDetail></ProductDetail>,
    },
    {
      path: "/student/:name",
      element: <Student></Student>,
    },
    {
      path: "/student",
      element: <B3></B3>,
    },
    {
      path: "/B4",
      element: <B4></B4>,
    },
    {
      path:"/account",
      element: <PrivateRoute element={<Account></Account>}></PrivateRoute>
    },
    {
      path:"/B6",
      element:<B6></B6>,
    },
    {
      path:"/login",
      element:<Login></Login>,
    },
    {
    path: "/teams",
    element: <Teams />,
    children: [
      {
        index: true,
        element: <TeamsIndex />
      },
      {
        path: ":teamId",
        element: <Team />
      }
    ]
  },
    {
      path: "*",
      element: <NotFound></NotFound>,
    },
  ]);
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  );
}
