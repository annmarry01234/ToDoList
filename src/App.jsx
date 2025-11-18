import React,{useState,useEffect} from "react";
import "./App.css";
import Header from "./Header.jsx";
function App() {
 const [input,setInput] = useState("");
 const [todos,setTodo] = useState(()=>{
    const saved = localStorage.getItem("todos");
    return saved?(JSON.parse(saved)):[];
    
 });
 useEffect(()=>{
    console.log("Saving to LS:", todos);
    localStorage.setItem("todos",JSON.stringify(todos));
 },[todos]);

 const addtodo =()=>{
       const newtodo = {
        id : Date.now(),
        text : input,
        done : false,
        editing : false
       };
       setTodo([...todos,newtodo]);
       setInput("");
    };

const toggleDone =(id) =>
 {
    setTodo(  todos.map(t=>
        t.id === id ? {...t,done:!t.done}:t
    ))
 };

 const DeleteId = (id) =>{
    setTodo(todos.filter(t=>t.id !== id));
 }

 const edit = (id) =>{
    setTodo(todos.map(t=> t.id === id? {...t,editing:true}:t))
 }

 const saveedit = (id,newText) =>{
    setTodo(
        todos.map(t=>t.id === id?{...t,text:newText,editing:false}:t)
    )
 }

 const clone =(id)=>{
   const clone1 = todos.find(t=>t.id === id)
const clone2 = {
        ...clone1,
        id:Date.now()
                }
    setTodo([...todos,clone2]);
 }

 return(
<div className = "container">
    <Header/>
    <input value = {input} onChange={(e=>setInput(e.target.value))}/>
    <button onClick = {addtodo}>Add</button>
    <ul>
        {todos.map(todo=>(
            <li key = {todo.id}>
                 <button onClick = {() => DeleteId(todo.id)}>Delete</button>
                 <button onClick = {() => edit(todo.id)}>Edit</button>
                 <button onClick = {() => clone(todo.id)}>Clone</button>
                <input type = "checkbox" checked ={todo.done} onChange={()=>toggleDone(todo.id)}/>            {todo.editing===true? (<input defaultValue={todo.text} onBlur = {(e) =>saveedit(todo.id,e.target.value)} onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    saveedit(todo.id,e.target.value);
                }
            }}/>) : (<span style ={{textDecoration:todo.done?"line-through":"none"}}>
                {todo.text}
            </span>)
         }
            </li>

        ))}
    </ul>
</div>
 );
}
export default App
