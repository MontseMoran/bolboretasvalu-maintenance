import logo from '/logo.png'
import './App.css'

function App() {
  return (
    <main className="maintenance">
      <section className="maintenance__card">
        <div className="logo-wrap">
          <img src={logo} className="logo" alt="Logo de Bolboretas Valú" />
        </div>
        <h1>Bolboretas Valú</h1>
        <p>
          Para mejorar la experiencia, esta página queda en mantenimiento hasta
          el 20/03.
        </p>
      </section>
    </main>
  )
}

export default App
