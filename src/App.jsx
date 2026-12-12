import './App.css'
import Nav from './componentes/Nav'
import dona1 from './assets/dona1.png'
import dona2 from './assets/dona2.png'
import Productos from './componentes/Productos'
import Form from './componentes/Form'
import Promo from './componentes/Promo'

function App() {
  return (
    <>
      <section className="portada">
        <Nav />

        <div className="contenido">
          <div className="presentacion">
            <h1>BELLAS DONAS</h1>
            <p>Un mundo lleno de dulzura</p>
          </div>
           <div className='donas'>
            <img className='dona1' alt='dona' src={dona1}/>
            <img className='dona2' alt='dona' src={dona2}/>
            </div>
        </div>
      </section>

      <section className="productos">
        <Productos/>
      </section>
      <section id='promos'>
        <Promo/>
      </section>
      <section>
        <Form/>
      </section>
    </>
  )
}

export default App