import { useState } from "react";

function AddItem({onSubmit}) {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");

    const submit = (e) => {
        e.preventDefault()
        onSubmit({name, amount})
        setName("")
        setAmount("")
    }

    return (
        <div className="">
            <form action="" className="form d-flex flex-column align-items-start" onSubmit={submit}>
                <input type="text" className="form-control mb-3" placeholder="Expense Title" value={name} onChange={(e) => {setName(e.target.value)}} />
                <input type="text" className="form-control mb-3" placeholder="Amount" value={amount} onChange={(e) => {setAmount(e.target.value)}} />
                <input type="submit" value="+" className="btn btn-success"/>
            </form>
        </div>
    )


}

export default AddItem;