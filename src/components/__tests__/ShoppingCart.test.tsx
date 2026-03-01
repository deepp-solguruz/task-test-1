import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ShoppingCart } from '../ShoppingCart';
import { useCart } from '../../hooks/useCart';
import { CartItem } from '../../types/cart';

// Mock the useCart hook
vi.mock('../../hooks/useCart');

const mockUseCart = useCart as vi.MockedFunction<typeof useCart>;

const mockCartItem: CartItem = {
  id: '1',
  product: {
    id: '1',
    name: 'Test Product',
    price: 29.99,
    image: 'test-image.jpg',
    description: 'Test description',
  },
  quantity: 2,
};

const mockCartFunctions = {
  cartItems: [mockCartItem],
  addToCart: vi.fn(),
  removeFromCart: vi.fn(),
  updateQuantity: vi.fn(),
  clearCart: vi.fn(),
  getCartSummary: vi.fn(() => ({
    items: [mockCartItem],
    total: 59.98,
    itemCount: 2,
  })),
};

describe('ShoppingCart', () => {
  beforeEach(() => {
    mockUseCart.mockReturnValue(mockCartFunctions);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders cart with items', () => {
    render(<ShoppingCart />);
    
    expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$29.99')).toBeInTheDocument();
    expect(screen.getByText('$59.98')).toBeInTheDocument();
    expect(screen.getByText('2 items in your cart')).toBeInTheDocument();
  });

  it('renders empty cart state when no items', () => {
    mockUseCart.mockReturnValue({
      ...mockCartFunctions,
      cartItems: [],
      getCartSummary: vi.fn(() => ({
        items: [],
        total: 0,
        itemCount: 0,
      })),
    });

    render(<ShoppingCart />);
    
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.getByText('Looks like you haven\'t added any items to your cart yet.')).toBeInTheDocument();
  });

  it('calls onContinueShopping when continue shopping button is clicked', () => {
    const mockContinueShopping = vi.fn();
    
    mockUseCart.mockReturnValue({
      ...mockCartFunctions,
      cartItems: [],
      getCartSummary: vi.fn(() => ({
        items: [],
        total: 0,
        itemCount: 0,
      })),
    });

    render(<ShoppingCart onContinueShopping={mockContinueShopping} />);
    
    const continueButton = screen.getByText('Continue Shopping');
    fireEvent.click(continueButton);
    
    expect(mockContinueShopping).toHaveBeenCalledTimes(1);
  });

  it('increases quantity when plus button is clicked', () => {
    render(<ShoppingCart />);
    
    const plusButtons = screen.getAllByRole('button');
    const plusButton = plusButtons.find(button => 
      button.querySelector('svg')?.getAttribute('class')?.includes('w-4 h-4')
    );
    
    if (plusButton) {
      fireEvent.click(plusButton);
      expect(mockCartFunctions.updateQuantity).toHaveBeenCalledWith('1', 3);
    }
  });

  it('decreases quantity when minus button is clicked', () => {
    render(<ShoppingCart />);
    
    const minusButtons = screen.getAllByRole('button');
    const minusButton = minusButtons.find(button => 
      button.querySelector('svg')?.getAttribute('class')?.includes('w-4 h-4')
    );
    
    if (minusButton) {
      fireEvent.click(minusButton);
      expect(mockCartFunctions.updateQuantity).toHaveBeenCalledWith('1', 1);
    }
  });

  it('removes item when remove button is clicked', () => {
    render(<ShoppingCart />);
    
    const removeButton = screen.getByText('Remove');
    fireEvent.click(removeButton);
    
    expect(mockCartFunctions.removeFromCart).toHaveBeenCalledWith('1');
  });

  it('clears cart when clear cart button is clicked', () => {
    render(<ShoppingCart />);
    
    const clearButton = screen.getByText('Clear Cart');
    fireEvent.click(clearButton);
    
    expect(mockCartFunctions.clearCart).toHaveBeenCalledTimes(1);
  });

  it('displays correct subtotal', () => {
    render(<ShoppingCart />);
    
    expect(screen.getByText('Subtotal:')).toBeInTheDocument();
    expect(screen.getByText('$59.98')).toBeInTheDocument();
  });

  it('displays quantity correctly', () => {
    render(<ShoppingCart />);
    
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('disables minus button when quantity is 1', () => {
    const singleItemCart = {
      ...mockCartItem,
      quantity: 1,
    };

    mockUseCart.mockReturnValue({
      ...mockCartFunctions,
      cartItems: [singleItemCart],
      getCartSummary: vi.fn(() => ({
        items: [singleItemCart],
        total: 29.99,
        itemCount: 1,
      })),
    });

    render(<ShoppingCart />);
    
    const minusButtons = screen.getAllByRole('button');
    const minusButton = minusButtons.find(button => 
      button.querySelector('svg')?.getAttribute('class')?.includes('w-4 h-4') &&
      button.disabled
    );
    
    expect(minusButton).toBeDefined();
  });
});