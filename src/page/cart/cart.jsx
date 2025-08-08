import './cart.css';
import { useContext } from 'react';
import { CartContext } from '../../components/context/cartContext';
import { FaTrashAlt } from "react-icons/fa";
import Trans from '../../components/trans';

function Cart(){
  const {cartItem,increaseQuantity,decreaseQuantity,deleteItem}=useContext(CartContext);
  const total=cartItem.reduce((acc,item)=>acc+item.price*item.quantity,0);
  return(
    <Trans>
      <div className='checkout'>
         <div className="ordersummary">
           <h1>Order Summary</h1>

           <div className="items">
             {cartItem.length === 0 ? (
               <p>Your cart is empty.</p>
             ) : (
               cartItem.map((item, index) => (
                 <div className="item_cart" key={index}>
                   <div className="image_name">
                     <img src={item.images[0]} alt="" />
                     <div className="content">
                         <h4>{item.title}</h4>
                         <p className='price_item'>${item.price}</p>

                       <div className="quantity_control">
                          <button onClick={()=>decreaseQuantity(item.id)}>-</button>
                          <span className='quantity'>{item.quantity}</span>
                          <button onClick={()=>increaseQuantity(item.id)}>+</button>
                       </div>
                     </div>
                   </div>
                     <button className='delete_item' onClick={()=>deleteItem(item.id)}>
                       <FaTrashAlt />
                     </button>
                 </div>
               ))
             )}
           </div>
           <div className="button_summary">
              <div className="shop_table">
                  <p>Total:</p>
                <span className='total_checkout'>${total.toFixed(2)}</span>
              </div>
           </div>
           <div className="button_div">
             <button type='submit' >place order</button>
           </div>
         </div>
      </div>
    </Trans>
  )
}
export default Cart;