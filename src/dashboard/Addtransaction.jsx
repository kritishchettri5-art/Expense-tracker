import React, { useState } from 'react'

const Addtransaction = ({ onAddTransaction }) => {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [category, setCategory] = useState("food and kitchen");
    const [type, setType] = useState("expense");

    const handleSubmit = (e) => {
        e.preventDefault();

        const transaction = {
            id: crypto.randomUUID(),
            description: description,
            amount: Number(amount),
            date: date,
            category: category,
            type: type,
        }
        onAddTransaction(transaction);

        setDescription("");
        setAmount("");
        setDate("");
        setCategory("food and kitchen");
        setType("expense");
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded">
            <h2 className="text-xl font-bold text-center mb-4">Add Transaction</h2>
            <form action="" className="flex flex-col gap-3" onSubmit={handleSubmit}>

                <label htmlFor="date">Date:</label>
                <input className="border p-2 rounded" type="date" id="date" name="date" value={date} onChange={(e) => {
                    setDate(e.target.value);
                }} />

                <label htmlFor="type">Transaction Type:</label>
                <select className="border p-2 rounded" value={type} name="type" id="type" required onChange={(e) => {
                    setType(e.target.value);
                }}>
                    <option value="" disabled>Select type</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <label htmlFor="amount">Amount:</label>
                <input value={amount} onChange={(e) => {
                    setAmount(e.target.value)
                }} className="border p-2 rounded" type="number" name="amount" id="amount" required />

                <label htmlFor="description">Description:</label>
                <input className="border p-2 rounded" type="text" id="description" name="description" value={description}
                    onChange={(e) => {
                        setDescription(e.target.value);
                    }}
                    required />

                <label htmlFor="category">Category:</label>
                <select value={category} onChange={(e) => {
                    setCategory(e.target.value);
                }} className="border p-2 rounded" name="category" id="category">
                    <option value="education">Education</option>
                    <option value="food and kitchen">Food and Kitchen</option>
                    <option value="alcohol">Alcohol</option>
                </select>

                <div className="flex items-center gap-2">
                    <input type="checkbox" name="clear" id="clear" />
                    <label htmlFor="clear">Clear all</label>
                </div>

                <button className="bg-blue-500 text-white p-2 rounded cursor-pointer" type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Addtransaction