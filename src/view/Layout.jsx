import { Outlet } from "react-router";
import { Link } from "react-router";

function Layout() {
  return (
    <div className="mx-auto max-w-100 w-full my-10 shadow-md p-4">
      <Outlet />
      <Link to="/">Home</Link>{" "}
      <Link to="/completed">Completed </Link>
    </div>
  );
}

export default Layout;
