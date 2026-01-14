import { Outlet } from "react-router";
import BottomNavBar from "./BottomNavBar";

function Layout() {
  return (
    <div className="min-h-screen mx-auto bg-slate-50 text-slate-900 md:p-8">
      <Outlet />
      <BottomNavBar />

    </div>
  );
}

export default Layout;
