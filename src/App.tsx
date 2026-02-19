import './App.css'


function FormularioDeEvento() {
  return (
    <form className='form-evento'>
      <h2>Preencha para criar um evento:</h2>
      <fieldset>
        <label>Qual o nome do evento?</label>
        <input type="text" name="nome" id="nome" />
      </fieldset>
    </form>
  )
}


function App() {
  return (
    <main>
      <header>
        <img src='/logo.png'></img>
      </header>
      <section>
        <img src='/banner.png'></img>
      </section>
      <FormularioDeEvento></FormularioDeEvento>
    </main>
  )
}

export default App
