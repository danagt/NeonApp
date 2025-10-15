import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import { CartProvider } from "./context/CartContext/CartContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer";
import ProductDetail from "./pages/ProductDetail";
import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <Header />
        <main className="main container">
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
          </Routes>
        </main>
        <Footer />
      </Router>  
    </CartProvider>
  );
};

export default App;