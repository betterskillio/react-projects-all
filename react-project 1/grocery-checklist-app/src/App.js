import { useState } from "react";

export default function App() {
   const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  function handleToggleItem(id) {
    setItems((prevItems) =>
                prevItems.map((item) =>
                item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  return (
    <>
      <Header />
      <AddItemForm onAddItem={handleAddItem} />
      <ul>
        {items.map((item) => (
          <GroceryItems 
            item={item}
            key={item.id}
            onToggleItem={handleToggleItem}
            onDeleteItem={handleDeleteItem}
          />
        ))}
      </ul>
    </>
  );
}

function GroceryItems({ item, onToggleItem, onDeleteItem }) {

  return(
    <li 
      style={{textDecoration: item.packed ? "line-through" : "none",
      color: item.packed ? "grey" : "black"
    }}>
      {item.name} - {item.quantity}x

      <MarkAsBought item={item} onToggleItem={onToggleItem}/>
      <DeleteItem item={item} onDeleteItem={onDeleteItem}/>
    </li>

  );
}

function Header() {
  return(
    <header>
      <h1>Grocery Check List</h1>
      <p>Plan your grocery shopping and never forget any items.</p>
    </header>
  );
}

function MarkAsBought({item, onToggleItem}) {
  return(
    <input 
      type="checkbox"
      checked={item.packed}
      onChange={() => onToggleItem(item.id)}
      title="Mark as bought"
      style={{marginLeft: "10px"}}
    />
  );
}

function DeleteItem({item, onDeleteItem}) {
  return(
    <button
      onClick={() => onDeleteItem(item.id)}
      style={{marginLeft: "1px", color: "red"}}
      title="Delete Item"
    >
      Delete
    </button>
  );
}

function AddItemForm({onAddItem}) {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault()

    if(!itemName.trim()) return

    const newItem = {
      id: Date.now(),
      name: itemName,
      quantity,
      packed: false
    }

    onAddItem(newItem);
    setItemName("");
    setQuantity(1);
  }

  return(
    <>
      <form onSubmit={handleSubmit}>

        <h3>Add a new item.</h3>
        <input 
          type="text" 
          placeholder="Add new grocery Item." 
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />

        <input 
          type="number" 
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button type="submit">ADD</button>

      </form>
    </>
  );
}

