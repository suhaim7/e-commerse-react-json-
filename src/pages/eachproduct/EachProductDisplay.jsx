import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import './eachproductdisplay.css'
import { PiGreaterThan } from "react-icons/pi";
const EachProductDisplay = () => {

  const { id } = useParams();
  const [eachProduct, setEachProducts] = useState();
  const [count,setCount] = useState(0);


  const fetchProduct = async () => {
    const res = await fetch(`http://localhost:3001/products/${id}`);
    const data = await res.json();


    setEachProducts(data);

  }
  useEffect(() => {
    fetchProduct();

  }, [id]);

  console.log(eachProduct);

  const userdata = JSON.parse(localStorage.getItem('loggedInUser')) ;
  // console.log(userdata.id);

 
 
  
  
  const cartHandler = async () => {
          
    if(count ==0 ){
          alert('add quantitiy');
          return;
          
        }
    const response = await fetch('http://localhost:3001/cartItems');
    const data = await response.json();

    const existingData = data.filter(item =>(
      userdata.id === item.userId && id === item.productId 
    ))
    console.log(existingData[0]);
    
    if(existingData.length > 0){
       
         const existingItem = existingData[0];
    const updatedQuantity = Number(existingItem.quantity) + count;

    const updateRes = await fetch(`http://localhost:3001/cartItems/${existingItem.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: updatedQuantity }),
    });

    if (updateRes.ok) {
      alert('Quantity updated successfully');
    } else {
      alert('Failed to update quantity');
    }
     


    }else{
        
            const cardItems = await fetch('http://localhost:3001/cartItems');
     const cart = await cardItems.json();

     const ids = cart.map(c => c.id).filter(id => !isNaN(id));
     const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 0;




    
    const cartData = {
    id:String(nextId),
    userId:userdata.id,
    productId:id,
    quantity:count,
  }
    
    const res = await fetch('http://localhost:3001/cartItems',{
           method:'POST',
           headers:{'content-type':'application/json'},
           body: JSON.stringify(cartData)

          });
          if(res.ok){
            alert("added successfully");

          }else{
            alert("failed");
          }
  }
    }
     

  if (!eachProduct) return <p>Loading...</p>;

  return (
    <div className='eachprod-container'>
      <div className='eachprod-head'>
        <p>Home <PiGreaterThan />  products <PiGreaterThan />  {eachProduct.title   } </p>
      </div>
      <div className='eachprod-second'>
        <div className='eachprod-left'>
          <div className='eachthreeprod'>
            <img src={eachProduct.image} alt="" />
          </div>
          <div className='eachthreeprod'>
            <img src={eachProduct.image} alt="" />
          </div>
          <div className='eachthreeprod'>
            <img src={eachProduct.image} alt="" />
          </div>
        </div>

        <div className='eachprod-center'>

          <img src={eachProduct.image} alt="" />

        </div>
        <div className='eachprod-right'>
          <div className='eachprod-right-first'>
            <h4>{eachProduct.title}</h4>

            <div className='oriprice'>
              <h5 className='fake'>${eachProduct.originalPrice}</h5> <h5>${eachProduct.price}</h5>
            </div>
          </div>
          <div className='eachprod-right-second'>
            <p>Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magn. Lorem ipsum dolor sit amet, consectetuer adipi scing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magn. </p>
            <ul>
              <li>Lorem ipsum dolor sit amet, adipi scing elit</li>
              <li>Lorem ipsum dolor sit amet, adipi scing elit</li>
              <li>Lorem ipsum dolor sit amet, adipi scing elit</li>
            </ul>

          </div>
          <div className='eachprod-right-three'>

            <div className='eachprod-right-three-first'>
               <div className='eachprod-right-three-count'>
                   <div className='negative' onClick={()=>{setCount(prev => 
                    prev>0 ? prev-1:prev
                   

                    )}}>
                    -
                   </div>
                   <div className='count'>
                    {count}
                   </div>
                   <div className="positive" onClick={()=>{
                    setCount(prev => prev + 1)
                   }}>
                    +
                   </div>
               </div>
               <div className='eachprod-right-three-addtocart' onClick={cartHandler}>
                   <p>Add to Cart</p>
               </div>
            </div>
            <div className='eachprod-right-three-second'>
               <p>Buy Now</p>
            </div>
          </div>
          <div>

          </div>

        </div>
      </div>


    </div>
  )
}

export default EachProductDisplay