import { Navbar } from "./Navbar";
import { Outlet } from "react-router";
export function Layout() {
  return (
    <div className="mx-auto max-w-500 w-full my-10 shadow-md p-4 text-black">
      <Navbar/>
      <Outlet/>
    </div>
  );
}


