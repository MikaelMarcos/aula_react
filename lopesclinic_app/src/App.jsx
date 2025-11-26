import { useState } from 'react' 
import './App.css' 

function App() {
  const [senha, setSenha] = useState(0)
  function chamarProximo() {
    setSenha(senha + 1)
  }

  function reiniciar() {
    setSenha(0)
  }

  return (
    <div className="container">
      <header>
        <h1>LopesClinic</h1>
        <h2>Painel de Chamada</h2>
      </header>

      <main>
        <div className="placa-senha">
          <p>Senha Atual:</p>
          {/* As chaves {} permitem colocar JavaScript no meio do HTML */}
          <span className="numero-gigante">{senha}</span>
        </div>

        <div className="botoes">
          {/* O onClick substitui o addEventListener */}
          <button onClick={chamarProximo} className="btn-chamar">
            Próximo Paciente 🔔
          </button>
          
          <button onClick={reiniciar} className="btn-reiniciar">
            Reiniciar Dia 🔄
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
