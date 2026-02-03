import Greeting from "./components/greeting";
import ShoppingList from "./components/shoppingList";
import OrderStatus from "./components/orderStatus";

export default function App() {
  const shoppingItems = ["Хлеб", "Молоко", "Яблоки"];

  const orders = [
    { orderId: 123, status: "в пути" },
    { orderId: 456, status: "доставлен" },
  ];

  return (
    <main>
      <h1>React homework</h1>

      <Greeting name="Сергей" />

      <h2>Список покупок</h2>
      <ShoppingList items={shoppingItems} />

      <h2>Статус заказов</h2>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </main>
  );
}
