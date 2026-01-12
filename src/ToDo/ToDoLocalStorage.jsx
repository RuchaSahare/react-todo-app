const todoKey="reactToDo";

export const getLocalStorage=()=>{
    const rawtodo=localStorage.getItem(todoKey);
    if(!rawtodo) return [];
    return JSON.parse(rawtodo);

}

export const setLocalStorage=(task)=>{
    //add data to local storage
    localStorage.setItem(todoKey,JSON.stringify(task));

}