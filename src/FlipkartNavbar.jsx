import "./FlipkartNavbar.css";

function FlipkartNavbar() {
  return (
    <header className="fk-navbar">
      <div className="fk-left">
        <h2 className="fk-logo">Flipkart</h2>
        <span className="fk-plus">
          Explore <b>Plus</b>
        </span>
      </div>

      <div className="fk-search">
        <input
          type="text"
          placeholder="Search for products, brands and more"
        />
        <button>🔍</button>
      </div>

      <div className="fk-right">
        <button className="fk-login">Login</button>
        <span>Become a Seller</span>
        <span>More</span>
        <span className="fk-cart">🛒 Cart</span>
      </div>

      
    </header>
  );
}

export default FlipkartNavbar;
