import Item from "../Item/Item";

function ItemList({ productos }) {
  return (
    <div className="itemlist-grid">
      {productos.map((producto) => (
        <Item key={producto.id} producto={producto} />
      ))}
    </div>
  );
}

export default ItemList;

// Es el listado de productos.

// Recibe el array productos desde ItemListContainer.

// Su trabajo es recorrer ese array con .map() y crear un Item por cada producto.

// es el “repartidor” que toma la lista completa y dice: 
// “A ver, este producto va en un Item, el siguiente en otro Item…”.