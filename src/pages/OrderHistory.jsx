import { useUser } from "../context/UserContext";

export default function Orders() {
  const { orders, user } = useUser();

  if (!user) return <p className="mt-4 text-center">Login to see your orders.</p>;

  const userOrders = orders.filter(order => order.user === user.email);

  if (userOrders.length === 0) return <p className="mt-4 text-center">No orders yet.</p>;

  return (
    <div className="container mt-4">
      <h2>Your Orders</h2>
      {userOrders.map((order, idx) => (
        <div key={idx} className="card mb-3">
          <div className="card-body">
            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Items:</strong></p>
            <ul>
              {order.items.map(item => (
                <li key={item.id}>{item.title} x {item.quantity}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
