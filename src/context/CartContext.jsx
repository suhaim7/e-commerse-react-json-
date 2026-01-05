import { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export const usecart = () => useContext(CartContext);

export const CartProvider = ({children}) => {


  const [displayItems, setDisplayItems] = useState([]);
  const [subTotal, setSubTotal] = useState(0);
  const [disc, setDisc] = useState(0);
  const [total, setTotal] = useState(0);



  const value = {setDisplayItems,setSubTotal,setDisc,setTotal,displayItems,subTotal,disc,total}


    return(
            <CartContext.Provider value={value} >
                {children}
            </CartContext.Provider>          
    )
}