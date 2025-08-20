import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInputs] = useState('');
  const [todo, setTodos] = useState([])
  const [editIndex, setEditIndex] = useState(null)
  const [editText, setEditText] = useState('')


  const handleEdit = (index, value) => {
    setEditIndex(index)
    setEditText(todo[index])
  }
  const handleAdd = () => {
    setTodos([...todo, input])
    setInputs ('');
  }

  const handleDelete = (index) => {
    setTodos(todo.filter((item, i) => i !== index))
  }

  return (
    <div className="App" style={{margin: '200px 200px', textAlign:'center'}}>
      <h1>Todo App</h1>
      <div className='form' style={{justifyContent:'center', alignItems:'center'}}>
        <input 
        type='text' 
        value= {input} 
        onChange={(e) => setInputs(e.target.value)} 
        placeholder='Type your task here'
        />
        <button onClick= {handleAdd} type='Submit' style={{margin: '0 3px'}}>Add</button>
      </div>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <ul>
          {todo.map((item, index) => {
            return <li 
            key={index} 
            className='li'>
              {item} 
              <button 
              onClick={() => handleEdit(index, item)} 
              style={{marginRight: '4px'}}>Edit</button>
              <button onClick= {() => handleDelete(index)}>Delete</button>
              </li>
          })}
        </ul>
      </div>
    </div>

  );
}

export default App;
