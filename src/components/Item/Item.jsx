import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext/CartContext";

import "./Item.css";

function Item({ producto }) {
  const { addToCart, removeFromCart } = useCart();

  return (
    <article className="item-card">
      <Link to={`/producto/${producto.id}`} className="item-link">
        <img src={producto.imagen} alt={producto.nombre} className="item-img"/>
        <h3 className="item-title">{producto.nombre}</h3>
        <p className="item-price">${producto.precio}</p>
      </Link>

      <div className="item-actions">
        <button onClick={() => addToCart(producto)}>Agregar</button>
        <button onClick={() => removeFromCart(producto.id)}>Quitar</button>
      </div>
    </article>
  );
}

export default Item;

// Es el componente de un producto individual.
// Recibe un solo producto como prop.

// Muestra imagen, nombre, precio y tiene los botones de carrito (Agregar/Quitar).
// Además, incluye el Link para ver la página de detalle (/producto/:id).
// es la tarjeta individual del producto, como una caja con foto, precio y botones.