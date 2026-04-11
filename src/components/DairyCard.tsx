
import { useBasket } from "./BasketContext";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import type { Dairy } from "../types/Dairy";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

type Props = {
  dairy1: Dairy;
};


export function DairyCard({dairy1}:Props)
{

const { basket, addToBasket,removeFromBasket } = useBasket();
const basketItem = basket.find(item => item.id === dairy1.id);
const quantity = basketItem?.quantity || 0;
return (
<li className="dairycard" >

{/* <img className="image" src={dairy1.image} alt={dairy1.name}  width="200"  height="150"/>     */}
<img 
  className="image" 
  src={`${import.meta.env.BASE_URL}${dairy1.image}`} 
  alt={dairy1.name} 
  width="200" 
  height="150"
/>
<p className="name">{dairy1.name}</p>
<p className="type">{dairy1.type}</p>
<p className="price">₹{dairy1.price}</p>
<p className="fat">Fat: {dairy1.fatPercentage}%</p> 
 
<div className="cart-controls">
    {quantity === 0 ? (
      <button onClick={() => addToBasket(dairy1)}>
        <AddShoppingCartIcon style={{ color: "green" }} />
      </button>
    ) : (
      <>
        <button onClick={() => removeFromBasket(dairy1)}>
          <RemoveShoppingCartIcon style={{ color: "red" }} />
        </button>

        <span className="qty">{quantity}</span>

        <button onClick={() => addToBasket(dairy1)}>
          <AddShoppingCartIcon style={{ color: "green" }} />
        </button>
      </>
    )}
  </div>
</li>
)}