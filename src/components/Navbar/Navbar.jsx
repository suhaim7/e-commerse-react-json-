import React, { useState } from 'react'

import { Link, NavLink, useNavigate } from 'react-router-dom';
import { IoPersonSharp } from "react-icons/io5";
import { FaShoppingBag } from "react-icons/fa";
import { RiArrowDropDownLine } from "react-icons/ri";

import { CiLogout } from "react-icons/ci";

import './Navbar.css';


const Navbar = ({logged,setLogged}) => {


  const navigate = useNavigate();


  const loggedOut = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/');



  }
  const loggedFunction = () => {
    localStorage.removeItem('loggedInUser');
    setLogged(false);
    
  }
   
  return (
    <div className='nav-container'>
      <div className='nav-box'>
        <h1 className='logo'>Vesta</h1>
        <ul className='nav-contents'>
          <NavLink className='nav-links'>
            <li>Home</li>
          </NavLink>
          <NavLink to='/categories' className='nav-links' >
            <li>Categories</li>
          </NavLink>
          <NavLink to="/contact" className='nav-links'>
            <li>Contact Us</li>
          </NavLink>
          <NavLink to='blog' className='nav-links'>
            <li>Blog</li>
          </NavLink>
        </ul>
        <div className='nav-right'>
          {
            !logged && (
               <div className='person-img' >
            <Link to={'/register'} className='person-img-link'>
              <IoPersonSharp />
            </Link>
            
            <RiArrowDropDownLine className='drop-down' />
          </div>
            )
          }
         
          <div className='nav-bag' >
            <Link to={'/cart'} className='drop-down-link'>
             <FaShoppingBag />
            </Link>
           
          </div>
        {
          logged &&(
 <div >
           <CiLogout className='logout-sign' onClick={()=>loggedFunction()}/>
          </div>
       
          )
        }

         

        </div>

      </div>
    </div>
  )
}

export default Navbar