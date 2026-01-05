import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'


const RouteOutlet = () => {
    const [logged,setLogged] = useState(() => {
    const user = localStorage.getItem('loggedInUser');
    return !!user;
  });
  return (
    <div>
        <Navbar logged={logged} setLogged={setLogged}/>
        <Outlet context={{setLogged}}/>
        <Footer/>
    </div>
  )
}

export default RouteOutlet