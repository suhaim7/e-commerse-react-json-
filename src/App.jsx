import { useState } from 'react'

import './App.css'

import Router from './routes/Routes'
import { CartProvider } from './context/CartContext'


function App() {
  

  return (
    < >
      <CartProvider>
             <Router />
      </CartProvider>
     
    </>
  )
}

export default App
