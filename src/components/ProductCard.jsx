import { Link } from 'react-router-dom';
import { useShopping } from '../contexts/ShoppingContext';

const ProductCard = ({ product }) => {
  const { id, name, brand, price, image_link } = product;
  const { state, dispatch, SHOPPING_ACTIONS } = useShopping();

  const displayBrand = brand?.trim() || 'No Brand';
  const formattedPrice = price ? `$${parseFloat(price).toFixed(2)}` : 'Price not available';
  const isInCart = state.cart.some(item => item.product ? item.product.id === id : item.id === id);
  const isInWishlist = state.wishlist.some(p => p.id === id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch({ type: SHOPPING_ACTIONS.INCREMENT_CART, payload: product });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    if (isInWishlist) {
      dispatch({ type: SHOPPING_ACTIONS.REMOVE_FROM_WISHLIST, payload: product });
    } else {
      dispatch({ type: SHOPPING_ACTIONS.ADD_TO_WISHLIST, payload: product });
    }
  };

  return (
    <div className="card">
      <Link to={`/product/${id}`} className="card-link">
        <div>
          <img 
            src={image_link || '/vite.svg'} 
            alt={name}
            style={{ 
              width: '100%', 
              height: 200, 
              objectFit: 'cover', 
              borderRadius: '8px',
              marginBottom: '1rem'
            }} 
            onError={(e) => e.target.src = '/vite.svg'}
          />
        </div>
        <h3 className="product-name" style={{fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem'}}>{name}</h3>
        <p className="product-brand" style={{fontWeight: 600, color: '#000', marginBottom: '0.5rem'}}>{displayBrand}</p>
        <p className="product-price" style={{fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)'}}>
          {formattedPrice}
        </p>
      </Link>

      <div className="card-actions">
        <button
          type="button"
          className={`icon-btn${isInCart ? ' active' : ''}`}
          onClick={handleAddToCart}
        >
          <span className="icon">🛒</span>
          <Link to="/cart" style={{color: 'inherit', textDecoration: 'none'}}>Keranjang</Link>
          {isInCart ? ' (Ada)' : 'Tambah'}
        </button>

        <button
          type="button"
          className={`icon-btn${isInWishlist ? ' favorite' : ''}`}
          onClick={handleToggleWishlist}
        >
          <span className="icon">{isInWishlist ? '♥' : '♡'}</span>
          {isInWishlist ? 'Remove' : 'Love'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
