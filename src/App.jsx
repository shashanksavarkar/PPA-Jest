import { useEffect, useState } from "react";
import "./index.css";

function App() {
  // State hook to store the list of products fetched from the API
  const [products, setProducts] = useState([]);
  
  // State hook to store the products currently in the user's shopping cart
  const [cart, setCart] = useState([]);
  
  // State hook to control the visibility (open/close) of the slide-out cart drawer
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch Products from DummyJSON API when the component mounts (empty dependency array)
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // Update products state with the array from the API response
        setProducts(data.products);
      });
  }, []);

  // Add a product to the shopping cart, or increment its quantity if it already exists
  const addToCart = (product) => {
    // Check if the product is already in the cart
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      // Map over the cart array and increment the quantity of the existing product
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );

      setCart(updatedCart);
    } else {
      // If it's a new product, add it to the cart list with an initial quantity of 1
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  // Increment the quantity of a specific cart item identified by its unique ID
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  // Decrement the quantity of a specific cart item; if quantity drops below 1, remove the item
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      // Filter out items that have a quantity of 0 or less
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  // Completely remove a product from the cart regardless of its quantity
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
  };

  // Compute total price of all items in the cart by multiplying price with quantity
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Compute total number of distinct units currently in the cart
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-left">
          <div className="logo-container">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">Pengbin Store</span>
          </div>
          <p className="subtitle">Premium E-Commerce Dashboard</p>
        </div>
        <div className="header-right">
          <button 
            className="header-cart-icon" 
            title="View Cart"
            aria-label="Toggle Cart"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="cart-svg">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </header>

      {isCartOpen && <div className="cart-backdrop" onClick={() => setIsCartOpen(false)} />}

      <div className="container">
        {/* Products Section */}
        <div className="products-section">
          <h1>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Products
          </h1>

          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <h2>{product.title}</h2>

                <p className="category">
                  {product.category}
                </p>

                <p className="price">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px', verticalAlign: 'middle' }}>
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  Add To Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className={`cart-section cart-drawer ${isCartOpen ? "open" : ""}`}>
          <div className="cart-drawer-header">
            <h1>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              Cart
            </h1>
            <button 
              className="close-drawer-btn" 
              onClick={() => setIsCartOpen(false)}
              aria-label="Close Cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">
              Cart is Empty
            </p>
          ) : (
            <>
              <div className="cart-items-container">
                {cart.map((item) => (
                  <div
                    className="cart-item"
                    key={item.id}
                  >
                    <div>
                      <h3>{item.title}</h3>

                      <p>${item.price}</p>
                    </div>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        -
                      </button>

                      <span data-testid="item-quantity">{item.quantity}</span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px', verticalAlign: 'middle' }}>
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="total-section">
                <h2>Total:</h2>

                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;