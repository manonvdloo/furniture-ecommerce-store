
import Hero from "./components/Hero";
import Navandcart from "./components/Navandcart";
import ProductCarousel from "./components/ProductCarousel";
import Promobar from "./components/Promobar"
import { useState } from "react";

const App = () => {

  const [itemsInCart, setItemsInCart] = useState([]);

  
  
  function addToCart(clickedItem, id) {

    console.log(id);

    
    

    
    const itemExists = itemsInCart.some(item => item.id === id);

    if (itemExists) {
      console.log('Item already in cart');
      handleIncreaseClick(id);
      
      

    } else {
      console.log('Adding new item to cart');
      setItemsInCart([...itemsInCart, clickedItem]);
    }

    /*setItemsInCart([...itemsInCart, clickedItem]); 
        /*make a copy of the items already in cart and then add the new item */
    

    
    
    
      
    
  }


  function handleIncreaseClick(itemID) {
  setItemsInCart(itemsInCart.map(item => {
    if (itemID === item.id) {
      return {
        ...item,
          count: item.count + 1,
      };
    } else {
      return item;
    }
  }))
}
  
 
  

  return (
    <div>
      <Promobar />
      <Navandcart itemsInCart = {itemsInCart} setItemsInCart={setItemsInCart} handleIncreaseClick={handleIncreaseClick}
      />
      <Hero />
      <ProductCarousel addToCart={addToCart}/>
      
 
    </div>
    
  );
}

export default App;
