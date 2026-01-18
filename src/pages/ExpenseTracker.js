import Header from "../components/Header.js"
import Items from "../components/Items.js";
import AddItem from '../components/AddItem.js';
import Total from '../components/Total.js'

import {useState, useEffect} from "react";

function ExpenseTracker() {
    const [items, setItems] = useState(
        [
        ]
    )

    let [sum, setSum] = useState(0)

    const addItem = (newItem) => {
        let newId = Math.max(...items.map(item => item.id)) + 1;
        if(newId === -Infinity) newId = 1;
        newItem.id = newId;
        setItems([...items, newItem]);
        setSum(sum + parseInt(newItem.amount));
    }

    const removeItem = (id) => {
        setSum(sum - (items.filter((item) => item.id === id))[0].amount)
        setItems(items.filter((item) => item.id !== id));
    }

  return (
    <div className="App container">
        <Header text="Expense Tracker" className="mb-3 mt-3"/>
        <Total total={sum}/>
        <AddItem onSubmit={addItem}/>
        <Items items={items} Delete={removeItem} />
    </div>
  );
}

export default ExpenseTracker;