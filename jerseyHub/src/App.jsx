import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 

  return (
    <>
      <div className="navbar">
        <div className= 'company_details'>
          <h3>Xavi's HQ</h3>
          <img src={heroImg} alt="company_logo" className='company_logo' />
        </div>
      
        <div className= "item_div">
          <p>FOOTBALL</p>
          <span> | </span> 
          <p> BASKETBALL </p>
          <span>| </span>
          <p>RETRO</p>
        </div>
      </div>
    </>
  )
}

export default App
