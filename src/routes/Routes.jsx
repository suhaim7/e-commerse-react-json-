// router.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RouteOutlet from '../Outlet/RouteOutlet';
import Home from '../pages/Home';
import About from '../pages/About';
import Product from '../components/products/Product';
import ProductDisplay from '../pages/productsdisplay/ProductDisplay';
import EachProductDisplay from '../pages/eachproduct/EachProductDisplay';
import Login from '../pages/Login/Login';
import Register from '../pages/register/Register';
import Cart from '../pages/Cart/Cart';
import Checkout from '../pages/checkout/Checkout';
import Billing from '../pages/billing/Billing';
import Contact from '../pages/contact/contact';
import Blog from '../pages/blog/blog';
import Categories from '../pages/categoryPage/categorypage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <RouteOutlet />,
    children: [
      { index: true, element: <Home /> },        
      { path: '/about', element: <About /> } ,
      {path:'/product',element:<ProductDisplay />}   ,
      {path:'/product/:id',element:<EachProductDisplay />},
      {path:'/login',element:<Login/>},
      {path:'/register',element:<Register/>},
      {path:'/cart',element:<Cart/>},
      {path:'/checkout',element:<Checkout/>},
      {path:'/bill',element:<Billing/>},
      {path:'/contact',element:<Contact/>},
      {path:'/blog',element:<Blog/>},
      {path:'/categories',element:<Categories/>},
    ]
  }
]);

export default function Router(){
    return <RouterProvider router={router}/>;
}
     
