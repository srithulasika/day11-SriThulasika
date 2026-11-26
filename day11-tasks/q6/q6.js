const cart = {
    items: [
        { id: 1, qty: 1 },
        { id: 2, qty: 1 }
    ],
    total: 0
};

// Add item 3
const newCart = {
    ...cart,
    items: [...cart.items, { id: 3, qty: 1 }]
};

// Increment item 2
const incrementedItems = newCart.items.map((item) =>
    item.id === 2 ? { ...item, qty: item.qty + 1 } : item
);

const incrementCart = {
    ...newCart,
    items: incrementedItems
};

// Remove item 1
const remainingItems = incrementCart.items.filter(
    (item) => item.id !== 1
);

const removeCart = {
    ...incrementCart,
    items: remainingItems
};

// Check the carts
console.log("Original cart:", cart);
console.log("After adding:", newCart);
console.log("After incrementing:", incrementCart);
console.log("After removing:", removeCart);

// Prove the original cart is unchanged
console.log("Original item count:", cart.items.length);
console.log("Original item 2 quantity:", cart.items[1].qty);