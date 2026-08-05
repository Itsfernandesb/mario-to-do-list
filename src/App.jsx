import { useState } from 'react'
import Header from './components/Header/Header'
import Card from './components/Card/Card'
import Footer from './components/Footer/Footer'
import { tarefas } from './data/tarefas'

function App() {
 
  const [listaTarefas, setListaTarefas] = useState(tarefas);

  return (
    <>
      <Header />

      <main className="container">
        <div className="lista-tarefas">

          {listaTarefas.map((tarefa) => (
            <Card
              key={tarefa.id}
              categoria={tarefa.categoria}
              tarefa={tarefa.texto}
              status={tarefa.status}
            />
          ))}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default App