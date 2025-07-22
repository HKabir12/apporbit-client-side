import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/shared/NotFound/ErrorPage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import PrivateRoute from "../routes/PrivateRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import HomeUser from "../pages/Dashboard/HomeUser";
import AddProduct from "../pages/Dashboard/AddProduct";
import UpdateProduct from "../pages/Dashboard/UpdateProduct";
import MyProfile from "../pages/Dashboard/MyProfile";
import ProductDetails from "../component/Product/ProductDetails";
import Products from "../component/Product/Products";
import MyProducts from "../pages/Dashboard/MyProducts";
import ReviewQueue from "../pages/Dashboard/ReviewQueue/ReviewQueue";
import ReportedContent from "../pages/Dashboard/ReportedContent/ReportedContent";
import Statistics from "../pages/Dashboard/Admin/Statistics";
import ManageUsers from "../pages/Dashboard/Admin/ManageUsers";
import ManageCoupons from "../pages/Dashboard/Admin/ManageCoupons";
import AdminRoute from "../routes/AdminRoute";
import ModeratorRoute from "../routes/ModeratorRoute";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        Component: HomeUser,
      },
      {
        path: "add-product",
        Component: AddProduct,
      },
      { path: "my-products", Component: MyProducts },
      {
        path: "update-product/:id",
        Component: UpdateProduct,
      },
      { path: "profile", Component: MyProfile },
      //moderator
      {
        path: "review-queue",
        element: (
          <ModeratorRoute>
            {" "}
            <ReviewQueue></ReviewQueue>{" "}
          </ModeratorRoute>
        ),
      },
      {
        path: "reported",
        element: (
          <ModeratorRoute>
            {" "}
            <ReportedContent></ReportedContent>{" "}
          </ModeratorRoute>
        ),
      },
      //admin
      {
        path: "stats",
        element: (
          <AdminRoute>
            <Statistics></Statistics>{" "}
          </AdminRoute>
        ),
      },
      {
        path: "users",
        element: (
          <AdminRoute>
            {" "}
            <ManageUsers></ManageUsers>{" "}
          </AdminRoute>
        ),
      },
      {
        path: "coupons",
        element: (
          <AdminRoute>
            {" "}
            <ManageCoupons></ManageCoupons>{" "}
          </AdminRoute>
        ),
      },
    ],
  },
  // {
  //   path: "product/:id",
  //   Component: ProductDetails,
  // },
  {
    path: "/products",
    element: (
      <PrivateRoute>
        <Products></Products>
      </PrivateRoute>
    ),
  },
  {
    path: "/product/:id",
    element: (
      <PrivateRoute>
        <ProductDetails />
      </PrivateRoute>
    ),
  },

  {
    path: "*",
    Component: ErrorPage,
  },
]);

export default router;
