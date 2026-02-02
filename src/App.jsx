import './App.css'
import { TodoList } from './features/todos/TodoList'

function App() {
  return (
    <>
      <div className='app-header'>
        <h1>Todo App</h1>
      </div>
      <TodoList />
    </>
  )
}

export default App
