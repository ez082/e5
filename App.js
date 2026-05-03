import React,{useState} from 'react';
import './App.css';

function Todo(){
  const [tasks,setTask]=useState([]);
  const [newTask,setNewTask]=useState('');
  const addtask=()=>{
    if(newTask.trim()==='')return;
    const task={
      id:Date.now(),
      text:newTask,
      completed:false,
    };
    setTask([...tasks,task]);
    setNewTask('');
  }
  const toggle=(id)=>{
    setTask(tasks.map(task=>task.id===id?{...task,completed:!task.completed}:task));
  }
  const dlt=(id)=>{
    setTask(tasks.filter(task=>task.id!==id));
  }
  return(
    <div className="App">
      <h1>Todo List</h1>
      <div>
      <input
      type="text"
      placeholder="type task"
      onChange={(e)=>{setNewTask(e.target.value)}}/>
      <button onClick={addtask}>Add Task</button>
    </div>
    <ul>
      {tasks.map((task)=>(
        <li className={task.completed?'completed':''}>
          <span onClick={()=>toggle(task.id)}>{task.text}</span>
          <button onClick={()=>dlt(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
    </div>
  )
}

function App() {
  return (
    <div className="App">
      <Todo/>
    </div>
  );
}

export default App;