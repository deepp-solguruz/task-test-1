# React Shopping Cart

A fully functional shopping cart application built with React, TypeScript, and Tailwind CSS. Features include add/remove items, quantity controls, subtotal calculation, localStorage persistence, and comprehensive unit tests.

## Features

- ✅ Add/remove items from cart
- ✅ Quantity controls with increment/decrement buttons
- ✅ Real-time subtotal calculation
- ✅ Persistent cart state using localStorage
- ✅ Empty cart state with "Continue Shopping" button
- ✅ Responsive design with Tailwind CSS
- ✅ Comprehensive unit tests with Vitest
- ✅ TypeScript for type safety

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Testing**: Vitest, React Testing Library
- **Icons**: Lucide React

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-shopping-cart
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI interface
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/           # React components
│   ├── ShoppingCart.tsx     # Main cart component
│   ├── ProductCard.tsx      # Product display component
│   └── __tests__/           # Component tests
├── hooks/               # Custom React hooks
│   ├── useCart.ts          # Cart state management hook
│   └── __tests__/          # Hook tests
├── types/               # TypeScript type definitions
│   └── cart.ts             # Cart-related interfaces
├── data/                # Mock data
│   └── mockProducts.ts     # Sample product data
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## API Reference

### useCart Hook

The `useCart` hook provides cart state management with localStorage persistence.

#### Methods

```typescript
const {
  cartItems,        // CartItem[] - Current cart items
  addToCart,        // (product: Product, quantity?: number) => void
  removeFromCart,   // (productId: string) => void
  updateQuantity,   // (productId: string, quantity: number) => void
  clearCart,        // () => void
  getCartSummary,   // () => Cart
} = useCart();
```

#### Usage Examples

```typescript
// Add item to cart
addToCart(product, 2);

// Remove item from cart
removeFromCart('product-id');

// Update item quantity
updateQuantity('product-id', 5);

// Clear entire cart
clearCart();

// Get cart summary
const { total, itemCount, items } = getCartSummary();
```

## Data Schema

### Product Interface

```typescript
interface Product {
  id: string;           // Unique product identifier
  name: string;         // Product name
  price: number;        // Product price in cents/dollars
  image: string;        // Product image URL
  description?: string; // Optional product description
}
```

### CartItem Interface

```typescript
interface CartItem {
  id: string;          // Same as product.id
  product: Product;    // Full product object
  quantity: number;    // Quantity in cart
}
```

### Cart Interface

```typescript
interface Cart {
  items: CartItem[];   // Array of cart items
  total: number;       // Total price
  itemCount: number;   // Total number of items
}
```

## Component Documentation

### ShoppingCart Component

Main cart component that displays cart items, handles quantity updates, and shows cart totals.

**Props**: None (uses useCart hook internally)

**Features**:
- Display cart items with product details
- Quantity increment/decrement controls
- Remove item functionality
- Real-time total calculation
- Empty cart state
- Continue shopping button

### ProductCard Component

Displays individual product information with add to cart functionality.

**Props**:
```typescript
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
```

## Testing

The project includes comprehensive unit tests for all components and hooks.

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage

# Run tests with UI
npm run test:ui
```

### Test Coverage

- ✅ useCart hook functionality
- ✅ ShoppingCart component interactions
- ✅ ProductCard component behavior
- ✅ localStorage persistence
- ✅ Cart calculations
- ✅ Empty state handling

## localStorage Persistence

Cart data is automatically saved to localStorage with the key `shopping-cart`. The cart state persists across browser sessions and page refreshes.

## Styling

The application uses Tailwind CSS with a custom design system including:

- Responsive grid layouts
- Custom animations and transitions
- Consistent color scheme
- Mobile-first design approach
- Accessible button states and interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT License - see LICENSE file for details