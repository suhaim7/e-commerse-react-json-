import React from 'react'
import {usecart} from '../../context/CartContext.jsx'
import './billing.css'
import {useNavigate} from 'react-router-dom'
const Billing = () => {
    const {displayItems,subTotal,disc,total} = usecart();
    const navigate = useNavigate();
    const handlePayment = async () => {
        try {
       
        for(const item of displayItems){
           
               const res =  await fetch(`http://localhost:3000/products/${item.id}`);
               const product = await res.json();

               const newStock = item.stock - item.quantity;
               const itemSold = item.sold + item.quantity;

                await fetch(`http://localhost:3000/products/${item.id}`,{
                    method:'PUT',
                    headers:{'content-type':'application/json'},
                    body: JSON.stringify({
                        ...product,
                        stock:newStock,
                        sold:itemSold
                 } )
                })

            }
            alert('payed successfully');
            navigate('/')
                
            } catch (error) {
                console.log(error);
        }
    }

  return (
    <div className='bill-container'>
        <div className='bill-first'>
            <div className='checkout-first-heading'>
                <div className='checkout-first-headings'> <p>Personal</p></div>
                    <div className='checkout-first-headings'> <p>Billing</p></div>
                    <div className='checkout-first-headings'> <p>Confirmation</p></div>
            </div>
            <div className='bill-content'>
                <div className='first-two'><p>Name on Card*</p><input type="text" /></div>
                <div className='first-two'><p>Card Number*</p><input type="text" /></div>
                
                <div className='first-three'>
                    <div className='same'><p>Valid Through*</p><input type="text" /></div>
                    <div className='same'><p>Cvv*</p><input type="text" /></div>
                </div>
                <div className='payment-default'><input type="checkbox" /><p>Save as default payment method</p></div>
                <div className='next-btn' onClick={handlePayment}><p>Proceed to Next Step</p></div>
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
                    <div className='checkout-second-four-first'><p>${total}</p></div>
                </div>
            </div>
    </div>
  )
}

export default Billing