import { useState } from 'react'
import React from 'react'
import './App.css'
import Manager from './components/Manager'
import Footer from  './components/footer'

import Navbar from './components/Navbar'
function App() {
  const [count, setCount] = useState(0)

  return (
    <><div>
      <Navbar/>
      <Manager/>
      <Footer/>
      </div>
    </>
    
  )
}

export default App;
