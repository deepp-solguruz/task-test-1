import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../ProductCard';
import { useCart } from '../../hooks/useCart';
import { Product } from '../../types/cart';

// Mock the useCart hook
vi.mock('../../hooks/useCart');

const mockUseCart = useCart as vi.MockedFunction<typeof useCart>;

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  price: 29.99,
  image: 'test-image.jpg',
  description: 'Test description',
};

const mockCartFunctions = {
  cartItems: [],
  addToCart: vi.fn(),
  removeFromCart: vi.fn(),
  updateQuantity: vi.fn(),
  clearCart: vi.fn(),
  getCartSummary: vi.fn(() => ({
    items: [],
    total: 0,
    itemCount: 0,
  })),
};

describe('ProductCard', () => {
  beforeEach(() => {
    mockUseCart.mockReturnValue(mockCartFunctions);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
    expect(screen.getByText('$29.99')).toBeInTheDocument();
    
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'test-image.jpg');
  });

  it('renders product without description', () => {
    const productWithoutDescription = {
      ...mockProduct,
      description: undefined,
    };

    render(<ProductCard product={productWithoutDescription} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$29.99')).toBeInTheDocument();
    expect(screen.queryByText('Test description')).not.toBeInTheDocument();
  });

  it('calls addToCart when add to cart button is clicked', () => {
    render(<ProductCard product={mockProduct} />);
    
    const addButton = screen.getByRole('button');
    fireEvent.click(addButton);
    
    expect(mockCartFunctions.addToCart).toHaveBeenCalledWith(mockProduct, 1);
    expect(mockCartFunctions.addToCart).toHaveBeenCalledTimes(1);
  });

  it('formats price correctly', () => {
    const expensiveProduct = {
      ...mockProduct,
      price: 1234.56,
    };

    render(<ProductCard product={expensiveProduct} />);
    
    expect(screen.getByText('$1,234.56')).toBeInTheDocument();
  });

  it('formats price with no decimal places for whole numbers', () => {
    const wholeNumberProduct = {
      ...mockProduct,
      price: 100,
    };

    render(<ProductCard product={wholeNumberProduct} />);
    
    expect(screen.getByText('$100.00')).toBeInTheDocument();
  });

  it('has accessible button with proper attributes', () => {
    render(<ProductCard product={mockProduct} />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('bg-blue-600', 'hover:bg-blue-700');
  });

  it('displays product image with correct attributes', () => {
    render(<ProductCard product={mockProduct} />);
    
    const image = screen.getByAltText('Test Product');
    expect(image).toHaveAttribute('src', 'test-image.jpg');
    expect(image).toHaveClass('w-full', 'h-48', 'object-cover');
  });
});