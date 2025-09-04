import { useState } from "react"



export default function App() {

    const [items, setItems] = useState([]);
    

    function handleAddItems(item) {
        setItems((items) => [...items, item])
    }

    function handleDeleteItems(id) {
        setItems((items) => items.filter(item=>item.id !== id))
    }

    function handleToggleItem(id){
        setItems((items) =>
            items.map((item) => 
                item.id === id ? {...item, packed: !item.packed} : item
            )
        )
    }

    function handleClearList() {
    const confirmed = window.confirm(
        "Do you want to clear all items?"
    );

       if(confirmed) setItems([])
    }
  
    return(
        <div className="app">
            <Heading/>
            <Form onAddItems={handleAddItems}/>
            <ItemList items={items} onDeleteItem={handleDeleteItems} onToggleItem={handleToggleItem} onClearList={handleClearList}/>
            <Stats items={items}/>
        </div>
    )
}

 

function Heading() {
    return <hi>WanderList</hi>
}

function Form({ onAddItems }) {

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState(1);
    

    function handleSubmit(e) {
        e.preventDefault()

        if (!name) return
        
        const newItem = {
            name, quantity, packed:false, id: Date.now()
        }
        console.log(newItem)

        onAddItems(newItem)

        setName("");
        setQuantity(1);

    }

    return(
        <form className="add-form" onSubmit={handleSubmit}>
            <h3>What items do you need for your trip?</h3>
            <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                {Array.from({length: 20}, (_, i) => i+1).map
                ((num => <option value={num} key={num}>{num}</option>))}
            </select>
            <input type="text" placeholder="Enter Items" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button>Add</button>
        </form>
    )
}

function ItemList({ items, onDeleteItem, onToggleItem, onClearList }) {
    const [sortBy, setSortBy] = useState("input");

    let sortedItems;

    if (sortBy === "input") sortedItems = items;

    if (sortBy === "name") {
        sortedItems = items.slice().sort((a,b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "packed") {
        sortedItems = items.slice().sort((a,b) => Number(a.packed) - Number(b.packed));
    }

    return(
        <div className="list">
           <ul>
            {sortedItems.map((item) => <Item item={item} onToggleItem={onToggleItem} onDeleteItem={onDeleteItem} key={item.id}/>)}
           </ul>

           <div className="actions">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="input">Sort by input order</option>
                <option value="name">Sort by description</option>
                <option value="packed">Sort by packed status</option>
            </select>
            <button onClick={onClearList}>Clear List</button>
           </div>
        </div>
    );
}

function Item({item, onDeleteItem, onToggleItem}) {

    return(
        <li>
            <input type="checkbox" value={item.packed} onChange={() => onToggleItem(item.id)}/>
            <span style={item.packed ? {textDecoration: "line-through"} : {}}>
            {item.quantity} {item.name}
            <button onClick={() => onDeleteItem(item.id)}>❌</button>
            </span>
        </li>
    );
}


function Stats({ items }) {
    const numItems = items.length;
    const numPacked = items.filter(item => item.packed).length;
    const percentPacked = numItems === 0 ? 0 : Math.round((numPacked/numItems)*100);
    
    return(
        <footer className="stats">
            <em>You have {numItems} items on your list and you already packed {numPacked} ({percentPacked}%)</em>
        </footer>
    );
}



