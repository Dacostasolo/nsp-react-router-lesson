import React from "react";
import { ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";

const TodoInfo = () => {
  const todoStatus = "completed"; // or 'completed'
  const baseStyles =
    "px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-full resize-none mt-2";
  const inprogressStyles = "bg-amber-200 rounded-full px-2 text-amber-800 ";
  const completedStyles = "  rounded-full px-2 bg-green-200 text-green-800";

  return (
    <div className="mx-auto mt-20 max-w-2xl pb-24 space-y-6 bg-white p-4 rounded-xl shadow-sm border flex flex-col justify-between border-slate-200">
      <Link className="flex gap-1 text-blue-600 font-bold" to="/todos">
        {" "}
        <ArrowLeft /> Back to List{" "}
      </Link>
      <div className="space-y-6 justify-between">
        <div className="flex justify-between">
          <div
            className={`rounded-full h-8 flex uppercase font-bold justify-center items-center px-2 py-3 ${
              todoStatus === "inprogress" ? inprogressStyles : completedStyles
            } `}
          >
            {" "}
            {todoStatus}
          </div>
          <div className="w-auto">
            <h2 className="uppercase font-bold text-slate-300">Created</h2>
            <p className="flex items-center gap-1 text-slate-500">
              {" "}
              <Calendar size={16} />
              10/1/26
            </p>
          </div>
        </div>
        <div className="space-y-4 " >
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Building React Router demo
          </h1>
          <p className="text-slate-700 mb-2">Task Notes</p>
          <textarea
            className={`h-44 ${baseStyles}`}
            name="taskDescription"
            id="taskDescription"
          ></textarea>
          <Button variant="saveChanges">Save Changes</Button>
        </div>
      </div>
    </div>
  );
};

export default TodoInfo;
