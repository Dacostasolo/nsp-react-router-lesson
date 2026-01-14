import Button from "./Button.jsx";
import { Link } from "react-router-dom";
import { Circle, Info } from 'lucide-react';

function Card({task, onDelete}) {
    return (

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group
        hover:border-indigo-200 transition-colors">
            <div className="p-4 flex items-center justity-between">
                <button className="flex items-center gap-3 flex-1 cursor-pointer">
                   <Circle className="text-slate-400"/>
                    <p className="text-slate-700 font-medium">{task.title}</p>
                </button>
               <div className="flex gap-1">
                {/* <Button variant="viewInfo"></Button> */}
                <Link className="viewInfo" to="/todo-info"> <Info /></Link>

                <Button variant="delete" onClick={() => onDelete(task.id)}></Button>
               </div>
            </div>
        </div>
    );
}

export default Card;