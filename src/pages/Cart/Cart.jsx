import React, { useEffect, useState } from 'react';
import './cart.css';
import { MdClose } from "react-icons/md";
import { Link, Navigate } from 'react-router-dom';
import { usecart } from '../../context/CartContext.jsx';

const Cart = () => {

  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  // context values
  const {
    displayItems, setDisplayItems,
    subTotal, setSubTotal,
    disc, setDisc,
    total, setTotal
  } = usecart();

  // ✅ SAFE user read
  const userdata = JSON.parse(localStorage.getItem('loggedInUser'));
  const userId = userdata ? String(userdata.id) : null;

  // 🔐 LOGIN GUARD
if (!userdata) {
  return (
    <div className="cart-auth-wrapper">
      <div className="cart-auth-card">
        <h2>🛒 Your cart is waiting</h2>
        <p>Please sign in to view items in your cart and continue shopping.</p>

        <Link to="/login" className="cart-login-btn">
          Login to Continue
        </Link>

        <Link to="/" className="cart-home-link">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}


  // 📦 Fetch cart + products
  const fetchData = async () => {
    if (!userId) return;

    const res = await fetch('http://localhost:3001/cartItems');
    const data = await res.json();

    const response = await fetch('http://localhost:3001/products');
    const pro = await response.json();

    setProducts(pro);

    const userCart = data.filter(item => item.userId === userId);
    setCartItems(userCart);

    const combinedItems = userCart
      .map(item => {
        const product = pro.find(
          prod => String(prod.id) === String(item.productId)
        );
        if (product) {
          return {
            ...product,
            quantity: item.quantity,
            total: Math.floor(item.quantity * product.originalPrice),
            cartId: item.id
          };
        }
        return null;
      })
      .filter(Boolean);

    setDisplayItems(combinedItems);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 💰 Calculate totals
  const calcTotal = (items) => {
    const subtotal = Math.floor(
      items.reduce((acc, item) => acc + item.total, 0)
    );

    const calcDiscount = Math.floor(
      items.reduce(
        (acc, item) =>
          acc + ((item.originalPrice - item.price) * item.quantity),
        0
      )
    );

    setSubTotal(subtotal);
    setDisc(calcDiscount);
    setTotal(subtotal - calcDiscount);
  };

  useEffect(() => {
    calcTotal(displayItems);
  }, [displayItems]);

  // ➕➖ Quantity buttons
  const handleButtons = (id, value) => {
    const updatedValues = displayItems.map(item => {
      if (item.id === id) {
        const newQty =
          value === 'inc'
            ? Math.min(item.quantity + 1, item.stock)
            : Math.max(item.quantity - 1, 1);

        return {
          ...item,
          quantity: newQty,
          total: Math.floor(newQty * item.originalPrice)
        };
      }
      return item;
    });

    setDisplayItems(updatedValues);
  };

  // ❌ Remove item
  const closeHandler = async (id) => {
    const res = await fetch(
      `http://localhost:3000/cartItems/${id}`,
      { method: 'DELETE' }
    );

    if (res.ok) {
      const latestItems = displayItems.filter(
        item => item.cartId !== id
      );
      setDisplayItems(latestItems);
    }
  };

  return (
    <div className='cartitem-conatiner'>
      <div className='cartitem-container-first'>
        <div className='cartitem-heading'>
          <div className='cartitem-heading-main'>
            <p>product</p>
          </div>
          <div className='cartitem-heading-maintwo'>
            <p>price</p>
            <p>Quantity</p>
            <p>Total</p>
          </div>
        </div>

        {displayItems.map(item => (
          <div className='cartitem-container-item' key={item.cartId}>
            <div className='cartitem-crossicon-holder'>
              <MdClose onClick={() => closeHandler(item.cartId)} />
              <div className='table-img'>
                <img src={item.image} alt="" />
              </div>
              <h4>{item.title}</h4>
            </div>

            <div className='cartitem-another-holder'>
              <p>${item.originalPrice}</p>
              <div className='cartitem-btn'>
                <div onClick={() => handleButtons(item.id, 'inc')}>+</div>
                <span>{item.quantity}</span>
                <div onClick={() => handleButtons(item.id, 'dec')}>-</div>
              </div>
              <p>${item.total}</p>
            </div>
          </div>
        ))}
      </div>

      <div className='cartitem-conatiner-second'>
        <div className='cartitem-total'>
          <p>Cart Total</p>
        </div>

        <div className='cartitems-values'>
          <h4>SUBTOTAL</h4>
          <p>${subTotal}</p>
        </div>

        <div className='cartitems-values'>
          <h4>DISCOUNT</h4>
          <p>${disc}</p>
        </div>

        <div className='cartitems-values'>
          <h4>TOTAL</h4>
          <p>${total}</p>
        </div>

        <Link to="/checkout" className='proceed-to-checkout-btn'>
          <div className='cartitem-next-step'>
            <p>Proceed To Checkout</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
