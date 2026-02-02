import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, removeTodo, toggleTodo, editTodo } from './todosSlice'
import './TodoList.css'

export function TodoList() {
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const todos = useSelector(state => state.todos.items)
  const dispatch = useDispatch()

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch(addTodo(input))
      setInput('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  const handleEditStart = (todo) => {
    setEditingId(todo.id)
    setEditText(todo.text)
  }

  const handleEditSave = (id) => {
    if (editText.trim()) {
      dispatch(editTodo({ id, text: editText }))
      setEditingId(null)
      setEditText('')
    }
  }

  const handleEditCancel = () => {
    setEditingId(null)
    setEditText('')
  }

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      handleEditSave(id)
    } else if (e.key === 'Escape') {
      handleEditCancel()
    }
  }

  return (
    <div className='todo-container'>
      <h2>My Todos</h2>
      <div className='input-container'>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='Add a new todo...'
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className='todo-list'>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type='checkbox'
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            {editingId === todo.id ? (
              <div className='edit-container'>
                <input
                  type='text'
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyPress={(e) => handleEditKeyPress(e, todo.id)}
                  autoFocus
                  className='edit-input'
                />
                <button
                  className='save-btn'
                  onClick={() => handleEditSave(todo.id)}
                >
                  Save
                </button>
                <button
                  className='cancel-btn'
                  onClick={handleEditCancel}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span>{todo.text}</span>
                <button
                  className='edit-btn'
                  onClick={() => handleEditStart(todo)}
                >
                  Edit
                </button>
                <button
                  className='delete-btn'
                  onClick={() => dispatch(removeTodo(todo.id))}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className='empty-message'>No todos yet. Add one to get started!</p>}
    </div>
  )
}
