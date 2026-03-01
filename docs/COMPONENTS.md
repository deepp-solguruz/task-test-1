# Component Documentation

## Overview

This document provides detailed documentation for all React components in the shopping cart application.

## ShoppingCart Component

The main cart component that displays cart items and handles cart operations.

### Location
`src/components/ShoppingCart.tsx`

### Props
None - uses the `useCart` hook internally for state management.

### Features
- Display cart items with product details
- Quantity increment/decrement controls
- Remove item functionality
- Real-time total calculation
- Empty cart state with continue shopping button
- Responsive design with Tailwind CSS

### Usage
```tsx
import { ShoppingCart } from './components/ShoppingCart';

function App() {
  return (
    <div>
      <ShoppingCart />
    </div>
  );
}
```

### Internal Structure
```tsx
function ShoppingCart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartSummary } = useCart();
  const { total, itemCount } = getCartSummary();
  
  // Component renders cart items or empty state
}
```

### States
- **Loading State**: Initial render while cart loads from localStorage
- **Empty State**: When cart has no items - shows empty cart message and continue shopping button
- **Populated State**: When cart has items - shows item list, controls, and totals

### User Interactions
- **Quantity Controls**: Plus/minus buttons to adjust item quantities
- **Remove Item**: Trash icon button to remove items completely
- **Clear Cart**: Button to empty entire cart
- **Continue Shopping**: Button in empty state to return to product view

### Styling Classes
- `bg-white rounded-lg shadow-md p-6` - Main container
- `border-b border-gray-200 pb-4` - Item separators
- `bg-blue-600 hover:bg-blue-700` - Primary buttons
- `bg-red-600 hover:bg-red-700` - Remove buttons
- `animate-fade-in` - Custom fade animation

## ProductCard Component

Displays individual product information with add to cart functionality.

### Location
`src/components/ProductCard.tsx`

### Props
```tsx
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
```

### Product Interface
```tsx
interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}
```

### Features
- Product image display
- Product name and price
- Add to cart button
- Responsive card layout
- Hover effects and animations

### Usage
```tsx
import { ProductCard } from './components/ProductCard';
import { useCart } from './hooks/useCart';

function ProductGrid() {
  const { addToCart } = useCart();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
}
```

### Internal Structure
```tsx
function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const handleAddToCart = () => {
    onAddToCart(product);
  };
  
  // Renders product image, details, and add button
}
```

### User Interactions
- **Add to Cart**: Button click adds product to cart
- **Hover Effects**: Card elevation and button color changes

### Styling Classes
- `bg-white rounded-lg shadow-md overflow-hidden` - Card container
- `hover:shadow-lg transition-shadow duration-300` - Hover effects
- `w-full h-48 object-cover` - Product image
- `bg-blue-600 hover:bg-blue-700` - Add to cart button

## App Component

Main application component that manages view state and navigation.

### Location
`src/App.tsx`

### Features
- View switching between products and cart
- Navigation header with cart badge
- Responsive layout
- State management for current view

### Usage
```tsx
// Entry point - used in main.tsx
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
```

### Internal Structure
```tsx
function App() {
  const [currentView, setCurrentView] = useState<'products' | 'cart'>('products');
  const { getCartSummary } = useCart();
  
  // Renders header navigation and current view
}
```

### View States
- **Products View**: Shows product grid with ProductCard components
- **Cart View**: Shows ShoppingCart component

### Navigation
- Header with view toggle buttons
- Cart badge showing item count
- Responsive navigation for mobile devices

## Custom Hooks

### useCart Hook

Custom hook for cart state management with localStorage persistence.

### Location
`src/hooks/useCart.ts`

### Features
- Cart state management
- localStorage persistence
- Memoized calculations
- Type-safe operations

### Usage
```tsx
import { useCart } from '../hooks/useCart';

function MyComponent() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartSummary
  } = useCart();
  
  // Use cart operations
}
```

## Styling System

### Tailwind Classes Used

#### Layout
- `container mx-auto px-4` - Responsive container
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` - Responsive grid
- `flex items-center justify-between` - Flexbox layouts

#### Components
- `bg-white rounded-lg shadow-md` - Card styling
- `border border-gray-300 rounded-md` - Input styling
- `bg-blue-600 hover:bg-blue-700 text-white` - Primary buttons
- `bg-red-600 hover:bg-red-700 text-white` - Danger buttons

#### Animations
- `transition-all duration-300` - Smooth transitions
- `animate-fade-in` - Custom fade animation
- `hover:shadow-lg` - Hover effects

### Custom CSS Classes

Located in `src/index.css`:

```css
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## Accessibility Features

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Proper tab order throughout components
- Enter key support for buttons

### Screen Reader Support
- Semantic HTML elements
- ARIA labels for icon buttons
- Descriptive alt text for images

### Visual Accessibility
- High contrast color scheme
- Clear focus indicators
- Readable font sizes and spacing

## Performance Optimizations

### React Optimizations
- `useCallback` for event handlers
- `useMemo` for expensive calculations
- Proper key props for list items

### Bundle Optimizations
- Tree-shaking with ES modules
- Lazy loading for large components
- Optimized Tailwind CSS purging

## Testing Strategy

### Component Tests
- Render testing with React Testing Library
- User interaction testing
- Props validation
- State change verification

### Hook Tests
- Custom hook testing with renderHook
- localStorage integration testing
- State persistence verification
- Error handling validation

### Example Test
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../ProductCard';

test('calls onAddToCart when button is clicked', () => {
  const mockAddToCart = jest.fn();
  const product = { id: '1', name: 'Test', price: 10, image: 'test.jpg' };
  
  render(<ProductCard product={product} onAddToCart={mockAddToCart} />);
  
  fireEvent.click(screen.getByText('Add to Cart'));
  expect(mockAddToCart).toHaveBeenCalledWith(product);
});
```