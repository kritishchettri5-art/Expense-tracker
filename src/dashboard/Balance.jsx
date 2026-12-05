import React from 'react'

const Balance = ({ transactions }) => {
    // getting the income type transactions
    const income = transactions.
        filter((trans) => trans.type === "income");
    reduce((total, trans) => total + trans.amount, 0)

    // getting the expense type transactions
    const expense = transactions.
        filter((trans) => trans.type === "expense");
    reduce((total, trans) => total + trans.amount, 0);

    // calculating the total balance
    const balance = income-expense;
    
    return (
        <div className="bg-blue-500 rounded-md text-white p-6 w-80 shrink-0">

            <h2 className="font-mono">Balance:</h2>

            <h1>{balance}</h1>

            <div className="font-mono">
                <div className="flex gap-2">
                    <h3>Total income:</h3>
                    <h3>{income}</h3>
                </div>

                <div className="flex gap-2">
                    <h3>Total expenses:</h3>
                    <h3>{expense}</h3>
                </div>
            </div>

        </div>
    )
}

export default Balance