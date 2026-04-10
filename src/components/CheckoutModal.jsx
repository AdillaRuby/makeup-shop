import { useState } from 'react';
import Button from './Button';
import { useShopping } from '../contexts/ShoppingContext';

const CheckoutModal = ({ isOpen, onClose, total, itemCount }) => {
  const [isAgreed, setIsAgreed] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { dispatch, SHOPPING_ACTIONS, state } = useShopping();

  const handleConfirm = () => {
    // Clear cart
    state.cart.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        dispatch({ type: SHOPPING_ACTIONS.DECREMENT_CART, payload: item.product });
      }
    });
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div style={{
        position: 'fixed', 
        top: 0, left: 0, right: 0, bottom: 0, 
        background: 'rgba(0,0,0,0.5)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        zIndex: 2000
      }} onClick={onClose}>
        <div style={{
          background: 'white', 
          padding: '2rem', 
          borderRadius: '12px', 
          textAlign: 'center',
          maxWidth: '400px', 
          width: '90%',
          animation: 'successPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
        }} onClick={e => e.stopPropagation()}>
          <div style={{fontSize: '5rem', color: '#4CAF50', marginBottom: '1rem', animation: 'checkBounce 0.6s ease'}}>✓</div>
          <h2 style={{color: '#4CAF50', marginBottom: '1rem'}}>Pesanan Berhasil!</h2>
          <p style={{color: 'var(--text)'}}>Terima kasih! Pesanan Anda telah dikonfirmasi.</p>
          <Button onClick={onClose} style={{marginTop: '1rem'}}>
            OK
          </Button>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', 
      top: 0, left: 0, right: 0, bottom: 0, 
      background: 'rgba(0,0,0,0.5)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      zIndex: 2000
    }} onClick={onClose}>
      <div style={{
        background: 'white', 
        padding: '2rem', 
        borderRadius: '12px', 
        maxWidth: '400px', 
        width: '90%', 
        maxHeight: '80vh', 
        overflowY: 'auto',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }} onClick={e => e.stopPropagation()}>
        <h2 style={{marginBottom: '1rem', color: 'var(--text-h)'}}>Konfirmasi Checkout</h2>
        <div style={{marginBottom: '1.5rem'}}>
          <p><strong>Total Items:</strong> {itemCount}</p>
          <p><strong>Total Harga:</strong> ${total}</p>
        </div>
        <div style={{display: 'flex', gap: '1rem', justifyContent: 'flex-end'}}>
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={handleConfirm}>
            Bayar Sekarang
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;