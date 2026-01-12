import { MdCheck,MdDeleteForever } from "react-icons/md";
export const ToDoList=({data,checked,onHandleToDoDelete,onHandleToDoCheck})=>{
    return <li className="todo-items">
                <span className={checked?"checkList":"notCheckList"}>{data}</span>
                <button className="check-btn" onClick={()=>onHandleToDoCheck(data)}><MdCheck /></button>
                <button className="delete-btn" onClick={()=>onHandleToDoDelete(data)}><MdDeleteForever /></button>
            </li>
}