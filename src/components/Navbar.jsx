import { Link } from 'react-router-dom';
import { useShopping } from '../contexts/ShoppingContext';


const Navbar = () => {
  const { state } = useShopping();
  const cartCount = state.cart.length;
  const wishlistCount = state.wishlist.length;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">💄 Makeup Shop</Link>
      </div>
      <div className="navbar-actions">
        <Link to="/cart" className="nav-btn">
          <span className="icon">🛒</span>
          <span>Keranjang</span>
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
        <Link to="/wishlist" className="nav-btn">
          <span className="icon">♡</span>
          <span>Love</span>
          {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

