export const menuPrices = new Map([
  ["Chicken Adobo", 65],
  ["Pork Sisig", 75],
  ["Fried Chicken with Rice", 70],
  ["Pork Chop with Rice", 80],
  ["Tocino with Rice", 65],
  ["Chop Suey", 45],
  ["Burger", 35],
  ["Sandwich", 30],
  ["Siomai", 25],
  ["French Fries", 40],
  ["Hotdog Sandwich", 30],
  ["Pancit Canton", 25],
  ["Spaghetti", 45],
  ["Batchoy", 50],
  ["Bottled Water", 15],
  ["Iced Tea", 20],
  ["Soft Drinks", 25],
  ["Iced Coffee", 35],
  ["Fruit Juice", 25],
  ["Halo-Halo", 45],
  ["Ice Cream", 25],
  ["Banana Cue", 20],
  ["Turon", 15],
]);

export class OrderValidationError extends Error {
  constructor(message) {
    super(message);
    this.status = 400;
  }
}

export function validateOrderItems(body) {
  if (!body || !Array.isArray(body.items) || body.items.length === 0 || body.items.length > menuPrices.size) {
    throw new OrderValidationError("Add at least one valid menu item.");
  }

  const items = new Map();
  for (const item of body.items) {
    if (!item || typeof item.name !== "string" || !menuPrices.has(item.name)) {
      throw new OrderValidationError("An order contains an unknown menu item.");
    }
    if (!Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
      throw new OrderValidationError("Each item quantity must be between 1 and 99.");
    }
    if (items.has(item.name)) {
      throw new OrderValidationError("Each menu item can only appear once in the order.");
    }
    items.set(item.name, { name: item.name, price: menuPrices.get(item.name), quantity: item.quantity });
  }

  return [...items.values()];
}
