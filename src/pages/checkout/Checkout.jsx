import React from 'react'
import './checkout.css'
import { usecart } from '../../context/CartContext.jsx';
import {Link} from 'react-router-dom'
const Checkout = () => {
    const { displayItems, setDisplayItems,
        subTotal, setSubTotal,
        disc, setDisc,
        total, setTotal } = usecart();
    displayItems.map(item => console.log(item));

  const originalTotal = total + 100;

    return (
        <div className='checkout-container'>
            <div className='checkout-first'>
                <div className='checkout-first-heading'>
                    <div className='checkout-first-headings'> <p>Personal</p></div>
                    <div className='checkout-first-headings'> <p>Billing</p></div>
                    <div className='checkout-first-headings'> <p>Confirmation</p></div>
                </div>
                <div className='checkout-first-content'>
                    <div className='checkout-first-names'>
                        <div className='checkout-first-namefirst'><p>First Name*</p><input type="text" required /></div>
                        <div className='checkout-first-namesecond'><p>Second Name*</p><input type="text" required /></div>
                    </div>
                    <div className='checkout-first-inputs'>
                        <div className='checkout-first-mail'><p>Email Address*</p><input type="email" required /></div>
                        <div className='checkout-first-number'><p>Phone Number*</p><input type="number" required /></div>
                    </div>
                    <div className='checkout-last-section'><p>Street Address*</p><input type="text" required /></div>
                    <div className='checkout-last-section'><p>Town /City*</p><input type="text" required /></div>
                    <div className='checkout-last-section'><p>Country*</p><input type="text" required /></div>
                    <div className='checkout-last-section'><p>Postcode / Zip*</p><input type="text" required /></div>
                   <Link to={'/bill'}> <div className='checkout-proceednext-step'><p>Proceed to next step </p></div></Link>
                   

                </div>
            </div>
            <div className='checkout-second'>
                <div className='checkout-second-first'><h5>Cart Details</h5></div>
                <div className='checkout-second-second'>
                    <div className='checkout-second-second-first'><p>PRODUCT</p></div>
                    <div className='checkout-second-second-second'>
                        <div className='checkout-second-second-second-quantity'><p>Quantity</p></div>
                        <div className='checkout-second-second-second-subtotal'><p>SUBTOTAL</p></div>
                    </div>
                </div>
               {
                displayItems.map(item => (
 <div className='checkout-second-three'>
                    <div className='checkout-second-three-first'><p>{item.title}</p></div>
                    <div className='checkout-second-three-second'>
                        <div className='checkout-second-three-second-qty'><p>{item.quantity}</p></div>
                        <div className='checkout-second-three-second-st'><p>${item.total}</p></div>

                    </div>
                </div>
                ))
               }
               
                <div className='checkout-second-four'>
                    <div className='checkout-second-four-first'><p>SUBTOTAL</p></div>
                    <div className='checkout-second-four-first'><p>${subTotal}</p></div>
                </div>
                <div className='checkout-second-five'>
                    <div className='checkout-second-four-first'><p>SHIPPING</p></div>
                    <div className='checkout-second-four-first'><p>$100</p></div>
                </div>
                <div className='checkout-second-six'>
                    <div className='checkout-second-four-first'><p>DISCOUNT</p></div>
                    <div className='checkout-second-four-first'><p>${disc}</p></div>
                </div>
                <div className='checkout-second-six'>
                    <div className='checkout-second-four-first'><p>Total</p></div>
                    <div className='checkout-second-four-first'><p>${originalTotal}</p></div>
                </div>
            </div>
        </div>
    )
}

export default Checkout