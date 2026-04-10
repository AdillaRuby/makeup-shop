import { Link } from 'react-router-dom';
import { useShopping } from '../contexts/ShoppingContext';
import Button from '../components/Button';
import { useState } from 'react';
import CheckoutModal from '../components/CheckoutModal';

const Cart = () => {
  const { state, dispatch, SHOPPING_ACTIONS } = useShopping();

  const incrementQty = (product) => {
    dispatch({ type: SHOPPING_ACTIONS.INCREMENT_CART, payload: product });
  };

  const decrementQty = (product) => {
    dispatch({ type: SHOPPING_ACTIONS.DECREMENT_CART, payload: product });
  };

  const removeFromCart = (product) => {
    dispatch({ type: SHOPPING_ACTIONS.REMOVE_FROM_CART, payload: {product} });
  };

  const [showModal, setShowModal] = useState(false);
  const handleCheckout = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const total = state.cart.reduce((sum, item) => sum + (parseFloat(item.product.price || 0) * item.quantity), 0).toFixed(2);

  if (state.cart.length === 0) {
    return (
      <div className="container">
        <h1>Keranjang Belanja</h1>
        <p style={{textAlign: 'center', color: 'var(--text)', fontSize: '1.2rem'}}>Keranjang kosong.</p>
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
      <h1>Keranjang Belanja ({state.cart.reduce((sum, item) => sum + item.quantity, 0)} item{state.cart.reduce((sum, item) => sum + item.quantity, 0) !== 1 ? 's' : ''})</h1>
      
      <div style={{display: 'grid', gap: '1.5rem', marginBottom: '2rem'}}>
        {state.cart.map(item => (
          <div key={item.product.id} className="card" style={{display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem'}}>
            <img 
              src={item.product.image_link || '/vite.svg'} 
              alt={item.product.name}
              style={{width: 80, height: 80, objectFit: 'cover', borderRadius: '8px'}}
            />
            <div style={{flex: 1}}>
              <h3 style={{margin: '0 0 0.5rem 0'}}>{item.product.name}</h3>
              <p style={{margin: '0 0 0.5rem 0', color: '#000', fontWeight: 600}}>{item.product.brand?.trim() || 'No Brand'}</p>
              <p style={{fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)', margin: '0 0 1rem 0'}}>${parseFloat(item.product.price || 0).toFixed(2)}</p>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <Button variant="secondary" onClick={() => decrementQty(item.product)} size="small">-</Button>
                <span style={{fontWeight: 600, minWidth: '30px', textAlign: 'center'}}>{item.quantity}</span>
                <Button onClick={() => incrementQty(item.product)} size="small">+</Button>
              </div>
            </div>
            <Button 
              variant="secondary" 
              onClick={() => removeFromCart(item.product)}
              style={{marginLeft: 'auto', padding: '0.5rem 1rem'}}
            >
              Hapus
            </Button>
          </div>
        ))}
      </div>

      <div style={{textAlign: 'right', fontSize: '1.5rem', fontWeight: 700}}>
        Total: ${total}
      </div>

      <div style={{textAlign: 'center', marginTop: '2rem'}}>
        <Button onClick={handleCheckout} style={{fontSize: '1.2rem', padding: '1rem 3rem'}}>Checkout</Button>
      </div>
      <CheckoutModal 
        isOpen={showModal} 
        onClose={closeModal} 
        total={total} 
        itemCount={state.cart.reduce((sum, item) => sum + item.quantity, 0)} 
      />

      <div style={{textAlign: 'center', marginTop: '1rem'}}>
        <Link to="/" style={{textDecoration: 'none'}}>
          <Button variant="secondary">Lanjut Belanja</Button>
        </Link>
      </div>
    </div>
  );
};

export default Cart;

