import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./view/Layout";
import Todos from "./view/Todos.jsx";
import CompletedTodos from "./view/CompletedTodo.jsx";

function App() {
  return <div>
    <BrowserRouter>
        <Routes>
          <Route path="/" Component={Layout}>
            <Route index Component={Todos}/>
            <Route path='completed' Component={CompletedTodos}/>
            
          </Route>
        </Routes>
    </BrowserRouter>
  </div>;
}

export default App;
