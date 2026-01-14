import { useEffect } from "react";
import Header from "../components/Header";
function CompletedTodos({view, onViewChange}) {


  useEffect(() => {
     if(window.location.pathname.includes("/completed")) {
      onViewChange("completed");
    }

    }, []);

  return ( <div>
    <Header view={view} onViewChange={onViewChange} />
  </div>);
}

export default CompletedTodos;
