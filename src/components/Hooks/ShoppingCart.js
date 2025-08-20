import React, { useState, useEffect } from 'react';

const ShoppingCart = () => {
  const [cart, setCart] = useState([
    { id: 1, name: 'Product 1', qty: 1 },
    { id: 2, name: 'Product 2', qty: 2 }
  ]);

  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.title = `Cart (${total})`;
    return () => (document.title = 'React App');
  }, [cart]);

  const add = () =>
    setCart([...cart, { id: Date.now(), name: `Product ${cart.length + 1}`, qty: 1 }]);

  const update = (id, qty) =>
    setCart(cart.map(i => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));

  const remove = id => setCart(cart.filter(i => i.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>
      <button onClick={add}>Add Item</button>
      {cart.map(i => (
        <div key={i.id} style={{ margin: '10px 0' }}>
          {i.name} &nbsp;
          <button onClick={() => update(i.id, i.qty - 1)}>-</button>
          <span style={{ margin: '0 8px' }}>{i.qty}</span>
          <button onClick={() => update(i.id, i.qty + 1)}>+</button>
          <button onClick={() => remove(i.id)} style={{ marginLeft: 8 }}>Remove</button>
        </div>
      ))}
    </div>
  );
};

export default ShoppingCart;
