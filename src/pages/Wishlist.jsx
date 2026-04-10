import { Link } from 'react-router-dom';
import { useShopping } from '../contexts/ShoppingContext';
import Button from '../components/Button';

const Wishlist = () => {
  const { state, dispatch, SHOPPING_ACTIONS } = useShopping();

  const removeFromWishlist = (product) => {
    dispatch({ type: SHOPPING_ACTIONS.REMOVE_FROM_WISHLIST, payload: product });
  };

  const addToCart = (product) => {
    dispatch({ type: SHOPPING_ACTIONS.INCREMENT_CART, payload: product });
  };

  if (state.wishlist.length === 0) {
    return (
      <div className="container">
        <h1>Daftar Love</h1>
        <p style={{textAlign: 'center', color: 'var(--text)', fontSize: '1.2rem'}}>Belum ada produk di daftar love.</p>
        <div style={{textAlign: 'center', marginTop: '2rem'}}>
          <Link to="/">
            <Button>Belanja Sekarang</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Daftar Love ({state.wishlist.length} item{state.wishlist.length > 1 ? 's' : ''})</h1>
      
      <div style={{display: 'grid', gap: '1.5rem', marginBottom: '2rem'}}>
        {state.wishlist.map(product => (
          <div key={product.id} className="card" style={{display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem'}}>
            <img 
              src={product.image_link || '/vite.svg'} 
              alt={product.name}
              style={{width: 80, height: 80, objectFit: 'cover', borderRadius: '8px'}}
            />
            <div style={{flex: 1}}>
              <h3 style={{margin: '0 0 0.5rem 0'}}>{product.name}</h3>
              <p style={{margin: '0 0 0.5rem 0', color: '#000', fontWeight: 600}}>{product.brand?.trim() || 'No Brand'}</p>
              {product.price && (
                <p style={{fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)', margin: '0'}}>
                  ${parseFloat(product.price).toFixed(2)}
                </p>
              )}
            </div>
            <div style={{display: 'flex', gap: '0.5rem', marginLeft: 'auto'}}>
              <Button 
                variant="secondary" 
                onClick={() => removeFromWishlist(product)}
                style={{padding: '0.5rem 1rem'}}
              >
                Hapus
              </Button>
              <Button 
                onClick={() => addToCart(product)}
                style={{padding: '0.5rem 1rem'}}
              >
                Ke Keranjang
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div style={{textAlign: 'center', marginTop: '2rem'}}>
        <Link to="/" style={{textDecoration: 'none'}}>
          <Button variant="secondary">Lanjut Belanja</Button>
        </Link>
      </div>
    </div>
  );
};

export default Wishlist;

