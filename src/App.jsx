import Home from './Section/Hero'
import './App.css'
import NavMenu from './componentes/NavMenu'
import Sobre from './Section/Sobre'
import Servicos from './Section/Servicos'
import Depoimentos from './Section/Depoimentos'
import Contato from './Section/Contato'

function App() {


  return (
    <>
      <NavMenu/>
       <Home/> 
       <Sobre/>
       <Servicos/>
       <Depoimentos/>
       <Contato/>
    </>
  )
}

export default App
