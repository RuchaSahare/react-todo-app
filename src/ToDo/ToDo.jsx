import { useState } from "react"
import "./ToDo.css"

import { ToDoForm } from "./ToDoForm";
import { ToDoList } from "./ToDoList";
import { ToDoDate } from "./ToDoDate";
import { getLocalStorage, setLocalStorage } from "./ToDoLocalStorage";



export const ToDo=()=>{
   
    const [task,setTask]=useState(()=>
        getLocalStorage()
    );

    const handleFormSubmit=(inputValue)=>{
        const {id,content,checked}=inputValue;

        if(!content) return;

        const ifTodoContentMatched=task.find(
            (curTask)=>curTask.content===content
    
        )

        if(ifTodoContentMatched) return;

        setTask((prevTask)=>[...prevTask,{id,content,checked}]);

    }
    //add data to local storage
    setLocalStorage(task);


    //Delete
    const handleDelete=(value)=>{
        const updatedTask=task.filter((curTask)=>curTask.content !== value)
        setTask(updatedTask);

    }

    //check
    const handleCheck=(content)=>{
        const updatedTask=task.map((curTask)=>{
            if(curTask.content==content){
                return {...curTask,checked:!curTask.checked};
            }
            else{
                return curTask;
            }
        })
        setTask(updatedTask)
    }


    
    return (
        <section className="todo-container">
        <header>
            <h1>ToDo List</h1>
            <ToDoDate />
            
        </header>
        <ToDoForm onAddToDo={handleFormSubmit} />
        <section className="unOrdList">
        <ul>
            {
                task.map((curTask,index)=>{
                    return <ToDoList 
                    key={curTask.id} 
                    data={curTask.content}
                    checked={curTask.checked}
                    onHandleToDoDelete={handleDelete}
                    onHandleToDoCheck={handleCheck} />
                    
                })
            }
        </ul>

        </section>
            <button className="clear-btn" onClick={()=>setTask([])}>Clear all</button>
        </section>
    )
}