
import './App.css'
import NavBar from './components/NavBar/NavBar.jsx'
import Hero from './components/Hero/Hero.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import Footer from './components/Footer/Footer.jsx'
import React from 'react';
import AgregarUsuario from './components/AgregarUsuario.jsx'
import EditarUsuario from './components/EditarUsuario.jsx'


function App() {


 

  return (
    <>
      <div className="App">
       <Gallery />
       <AgregarUsuario />
        <EditarUsuario />
      
      </div>


    </>
  )
}

export default App

 //<ListaUsuarios />
  //      <Footer />