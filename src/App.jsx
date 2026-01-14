import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./view/Layout";
import Todos from "./view/Todos.jsx";
import CompletedTodos from "./view/CompletedTodo.jsx";
import TodoInfo from "./view/TodoInfo.jsx";
import {useState} from "react";

function App() {
  const [view, setView] = useState('todos');

  const onSetView = (newView) => {
    setView(newView);
  }

  return <div>
    <BrowserRouter>
        <Routes>
          <Route path="/" Component={Layout}>
          
            <Route index element={<Todos view={view} onViewChange={onSetView}/>} />
            <Route path='completed' element={<CompletedTodos view={view} onViewChange={onSetView}/>}/>
            <Route path='todos' element={<Todos view={view} onViewChange={onSetView} />}/>
            <Route path='todo-info' Component={TodoInfo}/>
          </Route>
        </Routes>
    </BrowserRouter>
  </div>;
}

export default App;
