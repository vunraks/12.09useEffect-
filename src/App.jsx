import { useState, useEffect } from "react";

// ---- Fake API ----
function fakeAPI() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3
        ? resolve([
            { id: 1, text: "Сходить в магазин", done: false, createdAt: Date.now() },
            { id: 2, text: "Сделать дз", done: true, createdAt: Date.now() },
            { id: 3, text: "Позвонить другу", done: false, createdAt: Date.now() },
          ])
        : reject("Ошибка загрузки");
    }, 500);
  });
}

export default function App() {
  // Список дел
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );

  // Счётчики
  const [success, setSuccess] = useState(
    Number(localStorage.getItem("success") || 0)
  );
  const [error, setError] = useState(
    Number(localStorage.getItem("error") || 0)
  );

  // Мини-магазин
  const [products] = useState(
    JSON.parse(localStorage.getItem("products")) || [
      { id: 1, name: "Яблоко", price: 50 },
      { id: 2, name: "Банан", price: 30 },
      { id: 3, name: "Груша", price: 40 },
    ]
  );
  const [total, setTotal] = useState(0);

  // --- useEffect для сохранения в localStorage ---
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("success", success);
  }, [success]);

  useEffect(() => {
    localStorage.setItem("error", error);
  }, [error]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Загрузка списка дел
  const loadTodos = () => {
    fakeAPI()
      .then((data) => {
        setTodos(data);
        setSuccess((s) => s + 1);
      })
      .catch(() => {
        setError((e) => e + 1);
      });
  };

  // Посчитать сумму товаров
  const calcSum = () => {
    const sum = products.reduce((acc, p) => acc + p.price, 0);
    setTotal(sum);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Список дел</h2>
      <button onClick={loadTodos}>Загрузить дела</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text} — {t.done ? "✅" : "❌"} —{" "}
            {new Date(t.createdAt).toLocaleString()}
          </li>
        ))}
      </ul>

      <h3>Счётчики</h3>
      <p>Успехи: {success}</p>
      <p>Ошибки: {error}</p>

      <hr />

      <h2>Мини-магазин</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} — {p.price} ₽
          </li>
        ))}
      </ul>
      <button onClick={calcSum}>Посчитать сумму</button>
      <p>Итого: {total} ₽</p>
    </div>
  );
}
