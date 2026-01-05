import React from 'react'
import { RiArrowDropRightLine } from "react-icons/ri";
import './Button.css'
const Button = ({btntext}) => {
  return (
    <div className='btn-conatiner'>
        <div className='btn-holder'>
            <p>{btntext}</p>
            <RiArrowDropRightLine className='drop-right'/>

        </div>
    </div>
  )
}

export default Button