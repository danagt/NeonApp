import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext/CartContext";
import "./ProductDetail.css";

function ProductDetail(){
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { addToCart, removeFromCart } = useCart();
  
  useEffect(() => {
    setLoading(true);

    fetch("/data/products.json")
    .then((res) => {
      if (!res.ok) throw new Error("Error al cargar los productos");
      return res.json();
    })
    .then((data) => {
      const found = data.find((p) => p.id === parseInt(id));
      setProducto(found || null);
    })
    .catch((err) => console.error(err))
    .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Cargando...</p>;
  if (!producto) return <p>Producto no encontrado</p>;

    return (
    <section className="product-detail">
      <h2 className="product-title">{producto.nombre}</h2>
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="product-img"
      />
      <p className="product-desc">{producto.descripcion}</p>
      <p className="product-price"><strong>${producto.precio}</strong></p>

      <div className="product-actions">
        <button onClick={() => addToCart(producto)}>Agregar</button>
        <button onClick={() => removeFromCart(producto.id)}>Quitar</button>
      </div>

      {/* BOTON PARA VOLVER */}
      <div className="product-back">
        <Link to="/">⬅️ Volver a la tienda</Link>
      </div> 
    </section>
  ); 
};

export default ProductDetail;
