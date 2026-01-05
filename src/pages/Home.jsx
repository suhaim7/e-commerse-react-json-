import React, { useEffect, useState } from 'react'
import Hero from '../components/Hero/Hero'
import Button from '../components/Buttons/Button'
import './Home.css'
import Product from '../components/products/Product'
import {Link, NavLink} from 'react-router-dom'

const Home = () => {

  const [bestseller, setBestSeller] = useState([]);

  const BestSeller = async () => {
    const res = await fetch('http://localhost:3001/products');
    const data = await res.json();
    const top7 = data
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 7);
    setBestSeller(top7);




  }

  useEffect(() => {
    BestSeller();
  }, [])

  return (
    <div>
      <Hero />
      <div>
        <div className='herosec-container'>
          <div className='herosec-left'>
            <h1>Learn About Us And What Sets Us Apart</h1>
            <div className='herosec-p'>
              <p>Discover the latest trends in fashion, from everyday essentials to standout styles. Refresh your wardrobe with modern pieces, bold colors, and timeless elegance. Shop now and elevate your look with fashion that fits your life.</p>
            </div>
            <div className='herosec-btn'>
             <NavLink to='/blog' className='nav-links'>
            <Button btntext='Read Our Blogs' />
          </NavLink> 
            </div>
          </div>
          <div className='herosec-right'>
            <div className='herosec-first'>
              <div className='herosec-img1'>
                <img src="https://img.freepik.com/free-photo/beautiful-young-woman-holding-shopping-bags_23-2148316133.jpg?ga=GA1.1.214547797.1744994752&semt=ais_hybrid&w=740" alt="" />
              </div>
              <div className='herosec-img2'>
                <img src="https://img.freepik.com/free-photo/young-pretty-woman-listening-music-wireless-earphones_1303-20585.jpg?ga=GA1.1.214547797.1744994752&semt=ais_hybrid&w=740" alt="" />
              </div>
            </div>
            <div className='herosec-second'>
              <div className='inner'>
                <div className='front'>
                  <img src="https://img.freepik.com/free-photo/trendy-couple-gloomy-city_1157-14950.jpg?ga=GA1.1.214547797.1744994752&semt=ais_hybrid&w=740" alt="" />
                </div>
                <div className='back'>
                  <img src="https://img.freepik.com/premium-photo/woman-hat-much-like-famous-actress-croissant-eating-drinking-tea_160360-857.jpg?ga=GA1.1.214547797.1744994752&semt=ais_hybrid&w=740" alt="" />
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* third */}
      <div className='herothree-container'>
        <div className='herothree-first'>
          <div>
            <h1>Have a Look at Our Unique</h1>
            <h1>Selling Proportions</h1>
          </div>
          <div>
           <Link to={'/product'}className='to-product'>
           <Button btntext='See Our Products' />
            </Link>
          </div>
        </div>
        <div className='herothree-second'>
          <div className='herothree-sf'>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.</p>
          </div>
          <div className='herothree-ss'>
            <div className='herothree-ssf'>
              <h1>99%</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.</p>
            </div>
            <div className='herothree-sss'>
              <h1>100%</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.</p>
            </div>
          </div>
        </div>
      </div>

      {/* best seller */}
      
        <div className='bestseller-wrapper'>
          <div className='bestseller-headings'>
            <h1>Latest Ongoings</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla fringilla nunc in molestie feugiat. Nunc auctor consectetur elit, quis pulvina.</p>
          </div>
          <div className='bestseller-button'>
            <NavLink to='/blog' className='nav-links'>
            <Button btntext='Read All Blogs ' />
          </NavLink>
            
          </div>
        </div>
      

          <div className='bestseller-products'>
            {/* map */}
            {
              bestseller.map((data,index) => {
                return <Product key={index}img={data.image} title={data.title} desc={data.description} price={data.price}/>
              })

            }
          </div>
        </div>
      
     

    
  )
}

export default Home