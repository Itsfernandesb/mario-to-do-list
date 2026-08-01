import { useState } from 'react'
import Header from './components/Header/Header'

function App() {

  const [todos, setTodos] = useState([
    {
      id: 1,
      texto: "Estudar React",
      categoria: "Estudos",
      status: false
    },
    {
      id: 2,
      texto: "Trabalhar",
      categoria: "Dia-a-Dia",
      status: false
    },
    {
      id: 3,
      texto: "Ir para academia",
      categoria: "Saúde",
      status: false
    }
  ])

  const concluirTarefa = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, status: !todo.status } : todo
    ))
  }

  return <div className="app">
    <Header />

    <div className="todo-list">
      {todos.map((todo) => (
        <div className="todo" key={todo.id}>
          <div className="conteudo">
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => concluirTarefa(todo.id)} />
            <p>{todo.texto}</p>
            <p>({todo.categoria})</p>
          </div>
        </div>
      ))}
    </div>
  </div>
}

export default App
