import { Link } from "react-router";
import Input from '../components/Input';
import Card from '../components/Card';
import {useState} from 'react';
import Header from "../components/Header";
import {EmptyList} from "../components/EmptyList";

function Todos({  view = 'todos'}) {
  const [tasks, setTasks] = useState([]);

  const onAddTask = (task) => {
    setTasks([...tasks, {id: Date.now(), title: task, completed: false}]);
  }
  

  const handleDelete = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }
  
  const toggleCompleted = (taskId) => {
    let task = tasks.find((task) => task.id === taskId);
    setTasks([...tasks, !task.completed]);
  }

  return (
  <div className="max-w-2xl mx-auto pb-24">
  <Header pendingTasks={tasks.length} view={view} />

    <Input onAdd={onAddTask}/>
  <div className="space-y-3">
   {tasks.length === 0 ? (
    <EmptyList />
   ) : (
    tasks.map((task) => (
      <Card key={task.id} task={task} onDelete={handleDelete} onToggle={toggleCompleted}/>
    ))
   )}
  </div>
  </div>
  );
}

export default Todos;
