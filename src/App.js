import './App.css';
import ProductCard from './ProductCard';
import FlipkartNavbar from './FlipkartNavbar.jsx';

function App() {
  return (
    <>
    <div className = "App">
    <FlipkartNavbar></FlipkartNavbar>
    </div>

    <div className="app">
      <ProductCard
        name="iPhone 15"
        price="79,999"
        image="iphone.jpg"
      />

    <ProductCard
        name="Samsung"
        price="59,999"
        image="samsung.jpg"
      />

      <ProductCard
        name="Realme"
        price="29,999"
        image="realme.jpg"
      />
      

      <ProductCard
        name="Readmi"
        price="29,999"
        image="readme.jpg"
      />
      
      <ProductCard
        name="Oppo"
        price="49,999"
        image="oppo.jpg"
      />
    
      <ProductCard
        name="MacOs"
        price="1,00,000"
        image="mac.jpg"
      />

      <ProductCard
        name="Lenova"
        price="49,999"
        image="lenova.jpg"
      />

      <ProductCard
        name="Acer"
        price="39,999"
        image="acer.jpg"
      />

      <ProductCard
        name="Hp"
        price="49,999"
        image="hp.jpg"
      />


      <ProductCard
        name="Dell"
        price="39,999"
        image="dell.jpg"
      />


     
      </div>
    </>
  );
  
}

export default App;
