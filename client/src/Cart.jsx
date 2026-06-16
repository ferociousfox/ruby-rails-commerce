import { useSharedCart } from './context/CartContext';

export default function Cart() {
  const { items, addToCart, updateQuantity, deleteItem, isLoading } = useSharedCart();
  console.log('>>>>>>>> cart items from state', items);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>

      <h2>🛒 Your Shopping Cart</h2>
      {items?.length < 1 ? (
        <p>Your cart is empty.</p>
      ) : (
          items?.map((item) => (
            <div key={item.id} style={{ margin: '15px 0', padding: '10px', background: '#f9f9f9' }}>
              {/* 💡 Check if product object exists before trying to access attributes */}
              {item.product ? (
                <>
                  <strong>{item.product.name}</strong>
                  <p>Price: ${item.product.price} each</p>
                </>
              ) : (
                  <strong>Unknown Product Profile</strong>
                )}

              <div>Quantity: {item.quantity}</div>

              <div style={{ marginTop: '5px' }}>
                <button onClick={() => updateQuantity(item.id, item.quantity, 1)}>+</button>
                <button onClick={() => updateQuantity(item.id, item.quantity, -1)} style={{ margin: '0 5px' }}>-</button>
                <button onClick={() => deleteItem(item.id)} style={{ color: 'red' }}>Delete All</button>
              </div>
            </div>
          ))
        )}
    </div>
  );
}