// src/pages/Detail.jsx
// Product detail page

import { useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import Loader from '../components/Loader';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { useShopping } from '../contexts/ShoppingContext';

const Detail = () => {
  const { id } = useParams();
  const { data: products, loading, error } = useFetch();
  const { state, dispatch, SHOPPING_ACTIONS } = useShopping();

  const product = products.find(p => p.id === parseInt(id));

  if (loading) {
    return (
      <div className="container">
        <div style={{display: 'flex', justifyContent: 'center', padding: '4rem'}}>
          <Loader />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container">
        <h1>Product Not Found</h1>
        <div style={{textAlign: 'center', padding: '2rem'}}>
          <p style={{color: 'red'}}>Product not found or error loading data.</p>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayBrand = product.brand?.trim() || 'No Brand';
  const isInCart = state.cart.some(item => item.product ? item.product.id === id : item.id === id);
  const isInWishlist = state.wishlist.some(p => p.id === id);

  const handleAddToCart = () => {
    dispatch({ type: SHOPPING_ACTIONS.INCREMENT_CART, payload: product });
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: SHOPPING_ACTIONS.REMOVE_FROM_WISHLIST, payload: product });
    } else {
      dispatch({ type: SHOPPING_ACTIONS.ADD_TO_WISHLIST, payload: product });
    }
  };

  return (
    <div className="container">
      <Link to="/" style={{display: 'inline-block', marginBottom: '2rem'}}>
        <Button variant="secondary">← Back to Products</Button>
      </Link>
      
      <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '800px', margin: '0 auto'}}>
        <img 
          src={product.image_link || '/vite.svg'} 
          alt={product.name}
          className="detail-image"
          onError={(e) => {
            e.target.src = '/vite.svg';
          }}
        />
        
        <div>
          <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>{product.name}</h1>
          <p style={{fontSize: '1.2rem', color: '#000', fontWeight: 700, marginBottom: '0.5rem'}}>
            {displayBrand}
          </p>
          {product.price && (
            <p style={{fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--accent)'}}>
              ${parseFloat(product.price).toFixed(2)}
            </p>
          )}
          
          {product.description && (
            <div style={{marginBottom: '1.5rem'}}>
              <h3 style={{fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-h)'}}>
                Description
              </h3>
              <p style={{lineHeight: 1.6, color: 'var(--text)'}}>
                {product.description}
              </p>
            </div>
          )}
          
          {product.product_type && (
            <p><strong>Category:</strong> {product.product_type}</p>
          )}
          
          {product.product_link && (
            <p style={{marginTop: '1rem'}}>
              <a 
                href={product.product_link} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{color: 'var(--accent)', textDecoration: 'none'}}
              >
                View on official site →
              </a>
            </p>
          )}

          <div className="card-actions" style={{marginTop: '1.5rem'}}>
            <button
              type="button"
              className={`icon-btn${isInCart ? ' active' : ''}`}
              onClick={handleAddToCart}
              style={{marginRight: '1rem'}}
            >
              <span className="icon">🛒</span>
              {isInCart ? 'In Cart' : 'Add to Cart'}
            </button>

            <button
              type="button"
              className={`icon-btn${isInWishlist ? ' favorite' : ''}`}
              onClick={handleToggleWishlist}
            >
              <span className="icon">{isInWishlist ? '♥' : '♡'}</span>
              {isInWishlist ? 'Remove from Love' : 'Add to Love'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;

