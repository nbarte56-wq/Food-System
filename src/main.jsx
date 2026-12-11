import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Coffee,
  Grid2X2,
  IceCream2,
  Leaf,
  Minus,
  Plus,
  Search,
  Sandwich,
  ShoppingCart,
  Soup,
  Trash2,
  Utensils,
  UtensilsCrossed,
  X,
} from "lucide-react";
import "./styles.css";

const menu = [
  {
    category: "Rice Meals",
    id: "rice-meals",
    emoji: "🍚",
    items: [
      {
        name: "Chicken Adobo",
        price: 65,
        image:
          "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=85",
        tag: "Student favorite",
      },
      {
        name: "Pork Sisig",
        price: 75,
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Fried Chicken with Rice",
        price: 70,
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Pork Chop with Rice",
        price: 80,
        image:
          "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Tocino with Rice",
        price: 65,
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
      },
    ],
  },
  {
    category: "Vegetables",
    id: "vegetables",
    emoji: "🥗",
    items: [
      {
        name: "Chop Suey",
        price: 45,
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85",
      },
    ],
  },
  {
    category: "Snacks",
    id: "snacks",
    emoji: "🥪",
    items: [
      {
        name: "Burger",
        price: 35,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85",
        tag: "Popular",
      },
      {
        name: "Sandwich",
        price: 30,
        image:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Siomai",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "French Fries",
        price: 40,
        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Hotdog Sandwich",
        price: 30,
        image:
          "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=700&q=85",
      },
    ],
  },
  {
    category: "Noodles",
    id: "noodles",
    emoji: "🍜",
    items: [
      {
        name: "Pancit Canton",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Spaghetti",
        price: 45,
        image:
          "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Batchoy",
        price: 50,
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85",
      },
    ],
  },
  {
    category: "Drinks",
    id: "drinks",
    emoji: "🥤",
    items: [
      {
        name: "Bottled Water",
        price: 15,
        image:
          "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=700&q=85",
        tag: "Cheapest item",
      },
      {
        name: "Iced Tea",
        price: 20,
        image:
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Soft Drinks",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Iced Coffee",
        price: 35,
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Fruit Juice",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
      },
    ],
  },
  {
    category: "Desserts",
    id: "desserts",
    emoji: "🍨",
    items: [
      {
        name: "Halo-Halo",
        price: 45,
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
        tag: "A little treat",
      },
      {
        name: "Ice Cream",
        price: 25,
        image:
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Banana Cue",
        price: 20,
        image:
          "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=85",
      },
      {
        name: "Turon",
        price: 15,
        image:
          "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=700&q=85",
        tag: "Cheapest item",
      },
    ],
  },
];

const menuCategories = [
  { label: "All Foods", value: "all", Icon: Grid2X2 },
  { label: "Rice Meals", value: "Rice Meals", Icon: Soup },
  { label: "Filipino Dishes", value: "Filipino Dishes", Icon: UtensilsCrossed },
  { label: "Noodles", value: "Noodles", Icon: Utensils },
  { label: "Vegetables", value: "Vegetables", Icon: Leaf },
  { label: "Snacks", value: "Snacks", Icon: Sandwich },
  { label: "Beverages", value: "Drinks", Icon: Coffee },
  { label: "Desserts", value: "Desserts", Icon: IceCream2 },
];

function Price({ amount }) {
  return <span className="price">₱{amount}</span>;
}

function Sidebar({ activeCategory, onSelectCategory }) {
  return (
    <aside className="left-sidebar">
      <span className="nav-caption">MENU CATEGORIES</span>
      <nav className="side-nav" aria-label="Menu categories">
        {menuCategories.map(({ label, value, Icon }) => (
          <button
            className={`side-link${activeCategory === value ? " side-link-active" : ""}`}
            type="button"
            key={value}
            aria-pressed={activeCategory === value}
            onClick={() => onSelectCategory(value)}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <section className="perks-card">
        <span className="pick-tag">STUDENT TIP</span>
        <h2>Look for the Budget Pick</h2>
        <p>Affordable favorites, freshly made for your campus day.</p>
      </section>
    </aside>
  );
}

function TopBar({ cartCount, onOpenCart }) {
  return (
    <header className="top-bar">
      <a className="brand" href="#top" aria-label="Campus Food Menu home">
        <span className="brand-mark"><Leaf size={22} strokeWidth={2.2} /></span>
        <span className="brand-copy"><strong>Campus Food Menu</strong></span>
      </a>
      <div className="header-greeting">
        <span>YOUR CAMPUS CANTEEN</span>
        <strong>What would you like to eat today?</strong>
      </div>
      <button className="my-order-button" type="button" onClick={onOpenCart} aria-label={`My Order, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}>
        <ShoppingCart size={19} />
        {cartCount > 0 && <span className="my-order-count">{cartCount}</span>}
        <span>My Order</span>
      </button>
    </header>
  );
}

function FoodCard({ item, onAdd }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img className="food-image" src={item.image} alt={item.name} loading="lazy" />
        {item.tag && (
          <span className={`food-tag${item.tag === "Cheapest item" ? " tag-cheapest" : ""}`}>
            {item.tag}
          </span>
        )}
        <span className="availability-chip"><i /> Available</span>
      </div>
      <div className="food-card-info">
        <div className="food-name-row"><h3>{item.name}</h3></div>
        <div className="food-card-bottom">
          <Price amount={item.price} />
          <button className="add-button" type="button" aria-label={`Add ${item.name} to cart`} onClick={() => onAdd(item)}>
            <Plus size={15} strokeWidth={2.5} /><span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function FoodMenu({ searchQuery, activeCategory, onSearchChange, onAdd }) {
  const query = searchQuery.trim().toLocaleLowerCase();
  const allItems = menu.flatMap((section) =>
    section.items.map((item) => ({ ...item, category: section.category })),
  );
  const selectedCategory = menuCategories.find(({ value }) => value === activeCategory);
  const filteredItems = allItems.filter((item) => {
    const categoryMatches = activeCategory === "all"
      || item.category === activeCategory
      || (activeCategory === "Filipino Dishes" && ["Rice Meals", "Vegetables"].includes(item.category));
    const searchMatches = !query
      || item.name.toLocaleLowerCase().includes(query)
      || item.category.toLocaleLowerCase().includes(query)
      || String(item.price).includes(query);
    return categoryMatches && searchMatches;
  });

  return (
    <section id="menu" className="menu-list-section">
      <div className="menu-toolbar">
        <div>
          <span className="eyebrow">{query ? "SEARCH RESULTS" : "FRESHLY PREPARED"}</span>
          <h1>{query ? "Find your favorite" : selectedCategory?.label || "All Foods"}</h1>
          <span className="menu-result-count">{filteredItems.length} {filteredItems.length === 1 ? "dish" : "dishes"} to choose from</span>
        </div>
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search meals, dishes, or drinks..."
            aria-label="Search meals, dishes, categories, or prices"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
      </div>
      {filteredItems.length > 0 ? (
        <div className="menu-grid">
          {filteredItems.map((item) => <FoodCard key={item.name} item={item} onAdd={onAdd} />)}
        </div>
      ) : (
        <div className="empty-search" role="status">
          <Search size={22} aria-hidden="true" />
          <strong>No dishes found</strong>
          <span>Try another food name, category, or price.</span>
        </div>
      )}
    </section>
  );
}

function CartPanel({ cart, cartCount, cartTotal, isOpen, orderMessage, orderFailed, isSubmitting, onClose, onChangeQuantity, onRemove, onPlaceOrder }) {
  return (
    <>
      {isOpen && <button className="cart-backdrop" type="button" aria-label="Close cart" onClick={onClose} />}
      <aside className={`cart-panel${isOpen ? " cart-panel-open" : ""}`} aria-labelledby="cart-heading">
        <div className="cart-panel-heading">
          <div>
            <h2 id="cart-heading">Your order</h2>
            <span>{cartCount} {cartCount === 1 ? "item" : "items"} in your cart</span>
          </div>
          <button className="cart-close" type="button" aria-label="Close cart" onClick={onClose}><X size={20} /></button>
        </div>
        {orderMessage && <p className={`order-message${orderFailed ? " order-message-error" : ""}`} role={orderFailed ? "alert" : "status"}>{orderMessage}</p>}
        {cart.length > 0 ? (
          <div className="cart-items">
            {cart.map(({ name, price, image, quantity }) => (
              <article className="cart-item" key={name}>
                <img src={image} alt="" loading="lazy" />
                <div className="cart-item-details">
                  <strong>{name}</strong>
                  <span className="cart-item-unit-price">₱{price}</span>
                  <div className="quantity-control" aria-label={`Quantity of ${name}`}>
                    <button type="button" aria-label={`Decrease ${name} quantity`} onClick={() => onChangeQuantity(name, -1)}><Minus size={14} /></button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" aria-label={`Increase ${name} quantity`} onClick={() => onChangeQuantity(name, 1)}><Plus size={14} /></button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <button className="remove-item" type="button" aria-label={`Remove ${name} from cart`} onClick={() => onRemove(name)}><Trash2 size={15} /></button>
                  <strong>₱{price * quantity}</strong>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="cart-empty" role="status">
            <ShoppingCart size={30} aria-hidden="true" />
            <strong>Your cart is empty</strong>
            <span>Add a meal from the menu to get started.</span>
          </div>
        )}
        <div className="cart-checkout">
          <div className="cart-total"><span>Order total</span><strong>₱{cartTotal}</strong></div>
          <button className="place-order-button" type="button" disabled={cart.length === 0 || isSubmitting} onClick={onPlaceOrder}>
            {isSubmitting ? "Placing order..." : <>Place Order <ArrowRight size={17} /></>}
          </button>
        </div>
      </aside>
    </>
  );
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [orderFailed, setOrderFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toastTimeoutRef = useRef(null);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToCart(item) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.name === item.name);
      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.name === item.name ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        );
      }
      return [...currentCart, { name: item.name, price: item.price, image: item.image, quantity: 1 }];
    });
    setOrderMessage("");
    setOrderFailed(false);
    setToastMessage(`${item.name} added to your order`);
    window.clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(() => setToastMessage(""), 2400);
  }

  function changeQuantity(name, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) => item.name === name ? { ...item, quantity: item.quantity + amount } : item)
        .filter((item) => item.quantity > 0),
    );
    setOrderMessage("");
    setOrderFailed(false);
  }

  function removeFromCart(name) {
    setCart((currentCart) => currentCart.filter((item) => item.name !== name));
    setOrderMessage("");
    setOrderFailed(false);
  }

  async function placeOrder() {
    if (cart.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setOrderMessage("");
    setOrderFailed(false);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ items: cart.map(({ name, quantity }) => ({ name, quantity })) }),
      });
      const responseBody = await response.text();
      if (!responseBody.trim()) {
        throw new Error("Walang sagot mula sa order service. Tiyaking tumatakbo ang app gamit ang npm start at subukan ulit.");
      }
      let result;
      try {
        result = JSON.parse(responseBody);
      } catch {
        throw new Error("Hindi mabasa ang sagot ng order service. I-restart ang app gamit ang npm start at subukan ulit.");
      }
      if (!response.ok) {
        throw new Error(result?.error || `Hindi na-save ang order (HTTP ${response.status}). Subukan ulit.`);
      }
      if (typeof result?.order?.id !== "string" || !result.order.id) {
        throw new Error("Hindi nakumpirma ng order service ang pagkaka-save. Tingnan ang koneksiyon at subukan ulit.");
      }

      setOrderMessage(`Order #${result.order.id.slice(0, 8).toUpperCase()} placed successfully! Saved to order records.`);
      setCart([]);
    } catch (error) {
      setOrderFailed(true);
      setOrderMessage(error instanceof Error ? error.message : "Hindi na-save ang order. Subukan ulit.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="app-shell" id="top">
      <TopBar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <Sidebar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
      <main className="main-content">
        <FoodMenu
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onSearchChange={setSearchQuery}
          onAdd={addToCart}
        />
      </main>
      <CartPanel
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        isOpen={isCartOpen}
        orderMessage={orderMessage}
        orderFailed={orderFailed}
        isSubmitting={isSubmitting}
        onClose={() => setIsCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={removeFromCart}
        onPlaceOrder={placeOrder}
      />
      {toastMessage && <div className="cart-toast" role="status"><span>✓</span>{toastMessage}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
