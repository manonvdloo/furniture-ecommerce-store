import React from 'react'
import { headPhoneList, navList } from '../constants';
import { useState, useEffect } from 'react';



const Navandcart = ({itemsInCart, setItemsInCart, handleIncreaseClick}) => {
const [isNavOpen, setIsNavOpen] = useState(false); 
const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
const [totalPrice, setTotalPrice] = useState(0);
const [totalQuantity,setTotalQuantity] = useState(0);

/*When itemsInCart updates, this useEffect updates price per product and quantity of items in basket*/
useEffect(() => {
  let addingPriceInBasket = 0;
  let addingQuantityOfItemsInBasket = 0;
    itemsInCart.map(item => (
      /*addingPriceInBasket = addingPriceInBasket + (Math.round((item.price *100) * item.count)/100)*/
      addingPriceInBasket = addingPriceInBasket + ((item.price *100) * item.count)
      
    ))
    itemsInCart.map(item => (
      addingQuantityOfItemsInBasket = addingQuantityOfItemsInBasket + item.count
    ))
    setTotalQuantity(addingQuantityOfItemsInBasket);
    setTotalPrice(addingPriceInBasket / 100);
}, [itemsInCart])

/*When the X is clicked in the basket, this function removes the item from basket by filtering it out*/ 
function handleDeleteClick(itemID) {
  console.log('Delete clicked');
  setItemsInCart(itemsInCart.filter(item => 
  itemID !== item.id
  ))
}

/*When the Minus is clicked, this funtion decreases the quantity minus 1 and filters out card itmes on 0 quanity*/ 
function handleDecreaseClick(itemID) {
  console.log('Minus');
  let itemsInCartMinusItem = itemsInCart.map(item =>{
    if (itemID === item.id) {
      return {
        ...item,
          count: item.count - 1,
      };
    } else {
      return item;
    }
  });
  itemsInCartMinusItem = itemsInCartMinusItem.filter(item => 
    item.count > 0
  );
  setItemsInCart(itemsInCartMinusItem)
}




  return (
    <header id='navandcart' className='relative w-full h-1/3'>
      <nav className='flex w-full justify-between pt-6 pr-5 pl-5'>
      {/*flex lg:hidden is used to hide the hamburger menu on large devices*/}
        <div className='hamburger__menu--small devices flex lg:hidden' onClick={() => setIsNavOpen((value) => !value)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 12 10" fill="none">
            <path d="M1 1H11M1 5H11M1 9H11" stroke="#141718" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        
        <div className='nav__logo flex items-center justify-center'>
          <h2 className='font-poppins text-2xl font-medium'>3legant.</h2>
        </div>

        {/*hidden lg: flex only show horizontal menu links on large devices*/}
        <div className='nav__menu-items-desktop gap-10 justify-center items-center hidden lg:flex'> 
          {navList.map((item) => (
            <div>
            <a href='#' className='font-space-grotesk font-medium text-neutral-07'>{item}</a>
            </div>
          ))}
        </div>

        <div className='flex gap-8 items-center justify-center'>
          <div className='hidden lg:flex'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18.5 18.5L22 22M21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21C16.7467 21 21 16.7467 21 11.5Z" stroke="#141718" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className='hidden lg:flex'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18.5588 19.5488C17.5654 16.8918 15.0036 15 12 15C8.99638 15 6.4346 16.8918 5.44117 19.5488M18.5588 19.5488C20.6672 17.7154 22 15.0134 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 15.0134 3.33285 17.7154 5.44117 19.5488M18.5588 19.5488C16.8031 21.0756 14.5095 22 12 22C9.49052 22 7.19694 21.0756 5.44117 19.5488M15 9C15 10.6569 13.6569 12 12 12C10.3431 12 9 10.6569 9 9C9 7.34315 10.3431 6 12 6C13.6569 6 15 7.34315 15 9Z" stroke="#141718" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>
          </div>
          
          {/*When you click the cart__icon, the setIsCartDrawerOpen flips the value from false to true or reversed*/}
          <div className='cart__icon flex gap-1 items-center justify-center' onClick={() => setIsCartDrawerOpen((value) => !value)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L9 7C9 8.65685 10.3431 10 12 10C13.6569 10 15 8.65685 15 7V6" stroke="#141718" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15.6116 3H8.3886C6.43325 3 4.76449 4.41365 4.44303 6.3424L2.77636 16.3424C2.37001 18.7805 4.25018 21 6.72194 21H17.2783C19.75 21 21.6302 18.7805 21.2238 16.3424L19.5572 6.3424C19.2357 4.41365 17.5669 3 15.6116 3Z" stroke="#141718" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="10" fill="#141718"/>
              <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="12" fill="white" fontWeight="700" textalign="center">
                {totalQuantity}
              </text>
            </svg>
          </div>
        </div>
      </nav>


      {/*This is the mobile flyout hamburger menu*/}
      <nav className={isNavOpen ? 'flex, lg:hidden' : 'hidden'}>
        <div className='mobilenav absolute top-0 left-0 w-5/6 h-screen z-40 bg-white'>
          <div className='mobilenav__inner-margin m-8'>
            <div className='mobilenav__logo-and-close flex items-center justify-between'>
              <h2 className='font-poppins text-2xl font-medium'>3legant.</h2>
              <div onClick={() => setIsNavOpen(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z" fill="#6C7275"/>
                </svg>
              </div>
            </div>
            <div className='mobilenav__searchbox border border-neutral-04 border-solid rounded-md mt-5 p-3'>
              <div className='flex items-center gap-3'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18.5 18.5L22 22M21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21C16.7467 21 21 16.7467 21 11.5Z" stroke="#141718" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className='font-inter text-sm items-center text-neutral-04 font-normal'>Search</p>
              </div>
            </div>
            <div className='mobilenav__menu-items'>
              {navList.map((item) => (
                <div>
                  <h3 className='font-inter text-sm font-medium text-neutral-07 border-b border-solid border-neutral-03 pt-5 pb-5'>
                    <a href="#">{item}</a>
                  </h3> 
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/*This is the shopping cart, if isCartDrawerOpen is true, it is flex and shows the shopping cart*/}
      <div className={isCartDrawerOpen ? 'flex' : 'hidden'}>
        <div className='cart-drawer bg-white w-[413px] absolute top-0 right-0 h-max z-40'>
          <div className='cart-drawer__inner-margin m-6'>
            <div className='w-full flex justify-between relative'>
              <h3 className='font-poppins font-medium text-[28px] pb-7'>Cart</h3>
              <button className='cart-drawer__close-button absolute top-2 right-0' onClick={() => setIsCartDrawerOpen(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z" fill="#6C7275"/>
                </svg>
              </button>
            </div>
            {/*Here I map over the items in teh itemsInCart array and show a product card for each item*/} 
            <div>
              {itemsInCart.map((item) => (
                <div className='flex gap-5 border-b border-neutral-03 pb-6 pt-6'>
                  <div>
                    <div className='w-[88px]'><img src={item.img} alt="" /></div>
                  </div>
                  <div className='flex gap-5 justify-between w-full'>
                    <div className='flex flex-col'>
                      <h3 className='font-inter text-sm font-semibold items-start pb-3'>{item.title}</h3>
                      <p className='text-neutral-04 font-inter text-xs font-normal pb-2'>Color: Black</p>
                      <div className='w-[80px] h-[32px] border border-solid border-neutral-04 rounded-md flex items-center justify-between'>
                        <button className='minus__button pl-2' onClick={() => {handleDecreaseClick(item.id);}}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 11 2" fill="none">
                            <path d="M1.22925 1H10.5626" stroke="#121212" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </button>
                        <p className='font-inter text-xs font-semibold text-black-900'>{item.count}</p>
                        <button className='plus__button pr-2' onClick={() => {handleIncreaseClick(item.id);}}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 12 12" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M6.375 1.33301C6.375 1.1259 6.20711 0.958008 6 0.958008C5.79289 0.958008 5.625 1.1259 5.625 1.33301V5.62469H1.33325C1.12615 5.62469 0.958252 5.79259 0.958252 5.99969C0.958252 6.2068 1.12615 6.37469 1.33325 6.37469H5.625V10.6663C5.625 10.8734 5.79289 11.0413 6 11.0413C6.20711 11.0413 6.375 10.8734 6.375 10.6663V6.37469H10.6666C10.8737 6.37469 11.0416 6.2068 11.0416 5.99969C11.0416 5.79259 10.8737 5.62469 10.6666 5.62469H6.375V1.33301Z" fill="#121212"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className='flex flex-col items-end'>
                      <h3 className='font-inter text-sm font-semibold'>
                        $
                        {Math.round((item.price * 100) * item.count)/100}
                        </h3>
                      <button className='cross__button pt-2' onClick={() => {handleDeleteClick(item.id);}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z" fill="#6C7275"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/*This is the shopping cart total and checkout button and View Cart link*/}
            <div className='w-full flex justify-between pt-14'>
              <h3 className='font-poppins font-medium text-[20px] pb-7'>Total</h3>
              <h3 className='font-poppins font-medium text-[20px] pb-7'>${totalPrice}</h3>
            </div>
            
            <div className='flex w-full justify-center'>
              <button className='bg-neutral-07 pt-3 pb-3 w-full text-white mb-4 rounded-md font-inter font-medium'>
                <a href="#">Checkout</a>
              </button>
            </div>
            <div className='flex w-full justify-center'>
              <p className='font-inter text-sm font-semibold justify-center items-center align-middle border-b border-black'>View Cart</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navandcart;