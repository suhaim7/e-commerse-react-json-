import React from 'react'
import { RiArrowDropRightLine } from "react-icons/ri";
import logo from '../../assets/logo.png'
import './footer.css'
const Footer = () => {
    return (
        <div className='footer-container'>
            <div className='footer-upper'>
                <img src={logo} alt="" />
                <img src={logo} alt="" />
                <img src={logo} alt="" />
                <img src={logo} alt="" />
                <img src={logo} alt="" />
                <img src={logo} alt="" />

            </div>
            <div className='footer-down'>
                <div className='footer-headings'>
                    <h1>Vesta</h1>
                    <h1>Subscribe To Your Newsletter to Stay </h1>
                    <h1>Updated About Discounts </h1>
                    <div className='footer-input'>
                        <input type="email" />
                        <div className='footer-sidearrow'>
                               <RiArrowDropRightLine />
                        </div>
                    </div>
                </div>
            </div>
            <div className='copyright'>
                <p>Copyright © 2023 Renew Bariatrics, Inc </p>
            </div>
        </div>
    )
}

export default Footer