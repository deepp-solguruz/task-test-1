import { renderHook, act } from '@testing-library/react';
import { useCart } from '../useCart';
import { Product } from '../../types/cart';

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  price: 29.99,
  image: 'test-image.jpg',
  description: 'Test description',
};

const mockProduct2: Product = {
  id: '2',
  name: 'Test Product 2',
  price: 49.99,
  image: 'test-image-2.jpg',
  description: 'Test description 2',
};

describe('useCart', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
    localStorageMock.clear.mockClear();
  });

  it('should initialize with empty cart', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    expect(result.current.cartItems).toEqual([]);
    expect(result.current.getCartSummary().total).toBe(0);
    expect(result.current.getCartSummary().itemCount).toBe(0);
  });

  it('should load cart from localStorage on initialization', () => {
    const savedCart = [
      { id: '1', product: mockProduct, quantity: 2 }
    ];
    localStorageMock.getItem.mockReturnValue(JSON.stringify(savedCart));
    
    const { result } = renderHook(() => useCart());
    
    expect(result.current.cartItems).toEqual(savedCart);
    expect(localStorageMock.getItem).toHaveBeenCalledWith('shopping-cart');
  });

  it('should add new product to cart', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
    });
    
    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0]).toEqual({
      id: '1',
      product: mockProduct,
      quantity: 1,
    });
  });

  it('should increase quantity when adding existing product', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
    });
    
    act(() => {
      result.current.addToCart(mockProduct, 2);
    });
    
    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].quantity).toBe(3);
  });

  it('should remove product from cart', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
      result.current.addToCart(mockProduct2, 1);
    });
    
    expect(result.current.cartItems).toHaveLength(2);
    
    act(() => {
      result.current.removeFromCart('1');
    });
    
    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].product.id).toBe('2');
  });

  it('should update product quantity', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
    });
    
    act(() => {
      result.current.updateQuantity('1', 5);
    });
    
    expect(result.current.cartItems[0].quantity).toBe(5);
  });

  it('should remove product when quantity is set to 0', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
    });
    
    act(() => {
      result.current.updateQuantity('1', 0);
    });
    
    expect(result.current.cartItems).toHaveLength(0);
  });

  it('should clear all items from cart', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
      result.current.addToCart(mockProduct2, 2);
    });
    
    expect(result.current.cartItems).toHaveLength(2);
    
    act(() => {
      result.current.clearCart();
    });
    
    expect(result.current.cartItems).toHaveLength(0);
  });

  it('should calculate cart summary correctly', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 2); // 29.99 * 2 = 59.98
      result.current.addToCart(mockProduct2, 1); // 49.99 * 1 = 49.99
    });
    
    const summary = result.current.getCartSummary();
    
    expect(summary.total).toBe(109.97);
    expect(summary.itemCount).toBe(3);
    expect(summary.items).toHaveLength(2);
  });

  it('should save cart to localStorage when items change', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useCart());
    
    act(() => {
      result.current.addToCart(mockProduct, 1);
    });
    
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'shopping-cart',
      JSON.stringify([{ id: '1', product: mockProduct, quantity: 1 }])
    );
  });
});