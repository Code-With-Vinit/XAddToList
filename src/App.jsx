import React,{useState} from 'react'
import './App.css'

function App() {

  const [input,setInput]=useState("");
  const [lists,setLists]=useState([]);

  const handleInput=()=>{
    if(input.trim())
    {
      setLists(prev=>[...prev,{
      id:Date.now(),
      text:input
    }])
    setInput("");
    }
  }

  const handleRemove=(id)=>{
    setLists(prev=>prev.filter(item=>item.id!==id))
  }
 
  return (
    <div className='container'>
      <h1>Add Items to List</h1>
      <div className='text'>
        <input 
        type="text"
        name='item'
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        placeholder='Type something and press Enter' />
        <button className='btn' onClick={handleInput}>Add</button>
      </div>
      { lists.length>0 ? (lists.map((list)=>(
        <div key={list.id} className='items'>
          <span className='span-txt'>{list.text}</span>
          <button className="remove-btn" onClick={()=>handleRemove(list.id)}>Remove</button>
        </div>
      ))):(
        <p>No items yet. Add your first one!</p>
      )
      }
    </div>
  )
}

export default App
