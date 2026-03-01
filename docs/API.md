# API Documentation

## useCart Hook API

The `useCart` hook is the core API for managing shopping cart state in the React Shopping Cart application.

### Import

```typescript
import { useCart } from '../hooks/useCart';
```

### Return Values

```typescript
const {
  cartItems,        // CartItem[]
  addToCart,        // (product: Product, quantity?: number) => void
  removeFromCart,   // (productId: string) => void
  updateQuantity,   // (productId: string, quantity: number) => void
  clearCart,        // () => void
  getCartSummary,   // () => Cart
} = useCart();
```

### Methods

#### addToCart(product, quantity?)

Adds a product to the cart or increases quantity if already exists.

**Parameters:**
- `product: Product` - The product to add
- `quantity: number` (optional, default: 1) - Quantity to add

**Example:**
```typescript
const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 99.99,
  image: '/images/headphones.jpg'
};

// Add single item
addToCart(product);

// Add multiple items
addToCart(product, 3);
```

#### removeFromCart(productId)

Completely removes a product from the cart.

**Parameters:**
- `productId: string` - ID of the product to remove

**Example:**
```typescript
removeFromCart('1');
```

#### updateQuantity(productId, quantity)

Updates the quantity of a specific product in the cart.

**Parameters:**
- `productId: string` - ID of the product to update
- `quantity: number` - New quantity (if 0 or negative, item is removed)

**Example:**
```typescript
// Set quantity to 5
updateQuantity('1', 5);

// Remove item by setting quantity to 0
updateQuantity('1', 0);
```

#### clearCart()

Removes all items from the cart.

**Example:**
```typescript
clearCart();
```

#### getCartSummary()

Returns a summary of the current cart state.

**Returns:** `Cart` object with:
- `items: CartItem[]` - Array of cart items
- `total: number` - Total price of all items
- `itemCount: number` - Total number of items

**Example:**
```typescript
const { items, total, itemCount } = getCartSummary();
console.log(`Cart has ${itemCount} items totaling $${total.toFixed(2)}`);
```

### State Properties

#### cartItems

Array of current cart items.

**Type:** `CartItem[]`

**Example:**
```typescript
cartItems.forEach(item => {
  console.log(`${item.product.name}: ${item.quantity} @ $${item.product.price}`);
});
```

## Component APIs

### ShoppingCart Component

Main cart display component.

**Props:** None (uses useCart hook internally)

**Usage:**
```typescript
import { ShoppingCart } from './components/ShoppingCart';

function App() {
  return <ShoppingCart />;
}
```

### ProductCard Component

Product display component with add to cart functionality.

**Props:**
```typescript
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
```

**Usage:**
```typescript
import { ProductCard } from './components/ProductCard';

function ProductList() {
  const { addToCart } = useCart();
  
  return (
    <div>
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

## LocalStorage Integration

The cart automatically persists to localStorage using the key `shopping-cart`.

### Storage Format

```json
[
  {
    "id": "1",
    "product": {
      "id": "1",
      "name": "Wireless Headphones",
      "price": 99.99,
      "image": "/images/headphones.jpg"
    },
    "quantity": 2
  }
]
```

### Manual Storage Operations

```typescript
// Get cart from localStorage
const savedCart = localStorage.getItem('shopping-cart');
const cartData = savedCart ? JSON.parse(savedCart) : [];

// Save cart to localStorage
localStorage.setItem('shopping-cart', JSON.stringify(cartItems));

// Clear cart from localStorage
localStorage.removeItem('shopping-cart');
```

## Error Handling

The useCart hook includes error handling for localStorage operations:

```typescript
// Automatic error handling for corrupted localStorage data
useEffect(() => {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (savedCart) {
    try {
      const parsedCart = JSON.parse(savedCart);
      setCartItems(parsedCart);
    } catch (error) {
      console.error('Error parsing cart from localStorage:', error);
      // Cart remains empty if parsing fails
    }
  }
}, []);
```

## Performance Considerations

- Cart operations use `useCallback` to prevent unnecessary re-renders
- localStorage writes are debounced through React's useEffect
- Cart calculations are memoized with `useCallback`

## Type Safety

All cart operations are fully typed with TypeScript:

```typescript
// Type-safe product addition
const product: Product = { /* ... */ };
addToCart(product, 2); // ✅ Valid

// TypeScript will catch errors
addToCart("invalid", 2); // ❌ Type error
updateQuantity(123, 5);  // ❌ Type error
```