import { Link, NavLink, Outlet } from "react-router";
import { FaUser, FaPlus, FaList } from "react-icons/fa";
import { HiMenuAlt3 } from "react-icons/hi";
import useUserRole from "../hooks/useUserRole";
import { MdOutlineFactCheck, MdOutlineReport } from "react-icons/md";
const DashboardLayout = () => {
  const { role, roleLoading } = useUserRole();
  return (
    <div className="drawer lg:drawer-open bg-blue-100">
      {/* Drawer Toggle Button for Mobile */}
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Top Navbar (optional) */}
        <div className="w-full p-4 bg-base-200 flex justify-between items-center lg:hidden">
          <label
            htmlFor="dashboard-drawer"
            className="btn btn-ghost drawer-button"
          >
            <HiMenuAlt3 className="text-xl" />
          </label>
          <h1 className="text-lg font-bold">User Dashboard</h1>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side ">
        <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
        <aside className="w-64 h-full bg-base-200 text-base-content p-4">
          <Link to="/" className="text-2xl font-bold text-primary">
            AppOrbit
          </Link>
          <ul className="menu space-y-2">
            <li>
              <Link to="/dashboard/profile" className="flex items-center gap-2">
                <FaUser /> My Profile
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/add-product"
                className="flex items-center gap-2"
              >
                <FaPlus /> Add Product
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/my-products"
                className="flex items-center gap-2"
              >
                <FaList /> My Products
              </Link>
            </li>

            <li>
              <NavLink
                to="/dashboard/review-queue"
                className=" flex items-center gap-2"
              >
                <MdOutlineFactCheck className="text-lg" />
                Review Queue
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/reported"
                className=" flex items-center gap-2"
              >
                <MdOutlineReport className="text-lg" />
                Reported Content
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/stats">📊 Statistics</NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/users">👥 Manage Users</NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/coupons">🏷️ Manage Coupons</NavLink>
            </li>

            {!roleLoading && role === "moderator" && (
              <>
                <li>
                  <NavLink
                    to="/dashboard/review-queue"
                    className="btn btn-block"
                  >
                    Review Queue
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dashboard/reported" className="btn btn-block">
                    Reported Content
                  </NavLink>
                </li>
              </>
            )}
            {!roleLoading && role === "admin" && <></>}
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
