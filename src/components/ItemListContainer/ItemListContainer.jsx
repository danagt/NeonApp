import ItemList from "../ItemList/ItemList";
import productos from "/public/data/products";
import "./ItemListContainer.css";


function ItemListContainer() {
  return (
    <section className="itemlist-container">
      <h2 className="itemlist-title">Productos disponibles</h2>
      <ItemList productos={productos} />
    </section>
  );
}

export default ItemListContainer;

// Es el contenedor general de los productos.

// Su función es traer los datos de los productos 
// (en nuestro caso desde data/products.js) y pasárselos a ItemList.

// También se encarga de mostrar el título (“Productos disponibles”).
// es como la “mesa” donde pongo toda la mercadería antes de mostrarla.