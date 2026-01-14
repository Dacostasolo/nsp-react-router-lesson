
import { Plus, Trash2, Info, CheckCircle } from "lucide-react";
function Button({ variant, onClick, children, className = "" }){

    const baseStyles = "flex items-center justify-center gap-2 p-2 px-4 py-2 rounded-lg font-medium transition-all active:scale-95";

    const variants = {
    addTask: "bg-indigo-600 text-white hover:bg-indigo-700",
    delete: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-100 p-2 h-9 w-9 px-0",
    viewInfo: "bg-transparent hover:bg-slate-100 text-slate-500 p-2 h-9 w-9 px-0",
    saveChanges: "bg-indigo-600 text-white hover:bg-indigo-700 w-full"
  };

  return (
    <button onClick={onClick} className= {`${baseStyles} ${variants[variant]} ${className}`}>
        {variant === "addTask" && <Plus size={16} />}
        {variant === "delete" && <Trash2 size={16} />}
        {variant === "viewInfo" && <Info size={16} />}
        {variant === "saveChanges" && <CheckCircle size={16} />}
        {children}
    </button>

  );
};

export default Button;