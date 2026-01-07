import { useEffect, useState } from "react";

interface ShoppingItem {
  _id: string;
  name: string;
  bought: boolean;
}

const API_URL = "http://localhost:4000/items";

export default function ShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [text, setText] = useState("");

  
  const fetchItems = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  };

 
  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (text.trim() === "") return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: text })
    });

    setText("");
    fetchItems();
  };

  const toggleBought = async (item: ShoppingItem) => {
    await fetch(`${API_URL}/${item._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bought: !item.bought })
    });

    fetchItems(); 
  };

  const deleteItem = async (id: string) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <div className="card">
      <h1>🛒 Einkaufsliste</h1>

      <div className="input-row">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Produkt hinzufügen..."
        />
        <button onClick={addItem}>+</button>
      </div>

      <ul>
        {items.map(item => (
          <li key={item._id} className={item.bought ? "bought" : ""}>
            <div className="left">
              <input
                type="checkbox"
                checked={item.bought}
                onChange={() => toggleBought(item)}
              />
              <span>{item.name}</span>
            </div>
            <button onClick={() => deleteItem(item._id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
