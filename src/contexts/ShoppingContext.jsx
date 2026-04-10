import { createContext, useContext, useReducer, useEffect } from 'react';

const SHOPPING_ACTIONS = {
  INCREMENT_CART: 'INCREMENT_CART',
  DECREMENT_CART: 'DECREMENT_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  ADD_TO_WISHLIST: 'ADD_TO_WISHLIST',
  REMOVE_FROM_WISHLIST: 'REMOVE_FROM_WISHLIST'
};

const shoppingReducer = (state, action) => {
  switch (action.type) {
    case SHOPPING_ACTIONS.INCREMENT_CART:
      const existingCartItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingCartItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }]
      };
    case SHOPPING_ACTIONS.DECREMENT_CART:
      const existingDecrItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingDecrItem) {
        if (existingDecrItem.quantity > 1) {
          return {
            ...state,
            cart: state.cart.map(item =>
              item.product.id === action.payload.id
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
          };
        } else {
          return {
            ...state,
            cart: state.cart.filter(item => item.product.id !== action.payload.id)
          };
        }
      }
      return state;
    case SHOPPING_ACTIONS.REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload.product.id)
      };
    case SHOPPING_ACTIONS.ADD_TO_WISHLIST:
      return {
        ...state,
        wishlist: [...state.wishlist.filter(p => p.id !== action.payload.id), action.payload]
      };
    case SHOPPING_ACTIONS.REMOVE_FROM_WISHLIST:
      return {
        ...state,
        wishlist: state.wishlist.filter(p => p.id !== action.payload.id)
      };
    default:
      return state;
  }
};

const loadFromStorage = () => {
  try {
    return {
      cart: JSON.parse(localStorage.getItem('makeup-cart') || '[]'),
      wishlist: JSON.parse(localStorage.getItem('makeup-wishlist') || '[]')
    };
  } catch {
    return { cart: [], wishlist: [] };
  }
};

export const ShoppingContext = createContext();

export const ShoppingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shoppingReducer, loadFromStorage());

  useEffect(() => {
    localStorage.setItem('makeup-cart', JSON.stringify(state.cart));
    localStorage.setItem('makeup-wishlist', JSON.stringify(state.wishlist));
  }, [state]);

  return (
    <ShoppingContext.Provider value={{ state, dispatch, SHOPPING_ACTIONS }}>
      {children}
    </ShoppingContext.Provider>
  );
};

export const useShopping = () => {
  const context = useContext(ShoppingContext);
  if (!context) throw new Error('useShopping must be used within ShoppingProvider');
  return context;
};

