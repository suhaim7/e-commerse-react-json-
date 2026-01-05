import React, { useEffect, useState } from 'react'
import './productdisplay.css'
import { CiSearch } from "react-icons/ci";
import Product from '../../components/products/Product';
import { Link, Links } from 'react-router-dom';
const ProductDisplay = () => {

  const [products, setProducts] = useState([]);
 const [visibleCount, setVisibleCount] = useState(20);

  const [audienceFilter, setAudienceFilter] = useState([]);
  const [categoryFilter,setCategoryFilter] = useState([]);
  const [priceFilter, setPriceFilter] = useState([]);
  

  const [filteredProducts,setFilterdProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await fetch('http://localhost:3001/products');
    const data = await res.json();
    console.log(data);
    setProducts(data);
    // setSlicedProducts(data.slice(0,40))


  }
  useEffect(() => {
    fetchProducts();

  }, []);

  const handlerFilter = (value,filteringState,setFilteringState) => {
    const filteredValue = filteringState.includes(value) ? filteringState.filter(data => data !== value) : [...filteringState, value];
    setFilteringState(filteredValue);

    console.log(filteredValue);

  }



// Call this inside a `useEffect` whenever filters or products change
const filterData = () => {
  let filtered = [...products];

  // Filter by audience
  if (audienceFilter.length > 0) {
    filtered = filtered.filter(product =>
      audienceFilter.includes(product.audience)
    );
  }

  // Filter by category
  if (categoryFilter.length > 0) {
    filtered = filtered.filter(product =>
      categoryFilter.includes(product.category)
    );
  }

  // Filter by price range
 if (priceFilter.length > 0) {
  filtered = filtered.filter(product =>
    priceFilter.some(range => {
      const [min, max] = range.split('-').map(Number);
      // console.log(`Checking product ₹${product.price} against range ₹${min} - ₹${max}`);
      return Number(product.price) >= min && Number(product.price) <= max;
    })
  );
}


  setFilterdProducts(filtered);
};





  useEffect(() => {
      filterData();

  }, [audienceFilter,products,categoryFilter,priceFilter]);






  return (
    <div className='productdisp-container'>
      <div className='productdisp-left'>
        <div className="productdisp-cat">
          <div className='prod-h'> <span></span><h1>Categories</h1></div>

          <div className='productdisp-holder'>
            <input type="checkbox"  onClick={() => { handlerFilter("Bags",categoryFilter,setCategoryFilter) }} />
            <p>Bags</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox"  onClick={() => { handlerFilter("Accessories",categoryFilter,setCategoryFilter) }} />
            <p>Accessories</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox"  onClick={() => { handlerFilter("Jackets",categoryFilter,setCategoryFilter) }} />
            <p>Jacketes</p>
          </div>


        </div>
        <div className="productdisp-audience">
          <div className='prod-h'> <span></span><h1>Audience</h1></div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter("men",audienceFilter,setAudienceFilter) }} />
            <p>Men</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter("women",audienceFilter,setAudienceFilter) }} />
            <p>Womens</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter('children',audienceFilter,setAudienceFilter) }} />
            <p>Kids</p>
          </div>
        </div>
        <div className="productdisp-price">
          <div className='prod-h'> <span></span><h1>Price Range</h1></div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter("0-9",priceFilter,setPriceFilter) }} />
            <p>0-9</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter("10-19",priceFilter,setPriceFilter) }}/>
            <p>10-19</p>
          </div>
          <div className='productdisp-holder'>
            <input type="checkbox" onClick={() => { handlerFilter("20-30",priceFilter,setPriceFilter) }} />
            <p>20-30</p>
          </div>
        </div>
      </div>
      <div className="productdisp-right">
        <div className='productdisp-headings'>
          <h1>Our Collection Of Products</h1>
          <div className='productdisp-search'>
            <input type="text" />
            <div className='productdisp-searchbtn'>
              <CiSearch className='productdisp-btnlogo' />
            </div>
          </div>
          <div className='productdisp-p'>
            <p className='productdisp-smallhead'>Showing {filteredProducts.length} item(s)</p>
            <p className='productdisp-pp'>Lorem ipsum dolor sit amet, consectetur  , sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
        </div>


        <div className='productdisp-render'   >
          {

            filteredProducts.slice(0, visibleCount).map((data, index) => (
              <Link className='prodlink' to={`/product/${data.id}`}>
               <Product key={index} img={data.image} title={data.title} price={data.price} />
              </Link>
              
            ))
          }
        
        </div>
          <div className='showmore' onClick={() => setVisibleCount(prev => prev + 20)} ><p>show more</p> </div>
      </div>
    </div>
  )
}

export default ProductDisplay