import React from "react";
import { NavLink } from "react-router";
import { CheckCircle, ListChecksIcon } from "lucide-react";

function BottomNavBar() {
  const baseClasses =
    "flex flex-col h-16 px-6 rounded-2xl justify-center uppercase items-center font-medium transition-all duration-300";
  const activeClasses = "bg-blue-600 text-white shadow-sm";
  const inactiveClasses = "text-gray-500 hover:text-gray-900 bg-transparent";

  return (
    <div className="flex justify-center mx-auto w-full absolute bottom-0 left-0 right-0 mb-4 px-4">
      <div className="flex bg-white h-20 p-2 rounded-3xl border border-gray-300 items-center shadow-md gap-2">
        <NavLink
          to="/todos"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <ListChecksIcon size={16} />
          Tasks
        </NavLink>

        <NavLink
          to="/completed"
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <CheckCircle size={16} />
          Done
        </NavLink>
      </div>
    </div>
  );
}

export default BottomNavBar;
