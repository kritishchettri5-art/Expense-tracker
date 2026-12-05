import React from 'react'
import Addtransaction from './Addtransaction'
import Balance from './Balance'
import { useState } from 'react'
import Transactionhistory from './Transactionhistory'

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);

  const addtransaction = (newTransaction) => {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction
    ]);
  }
  return (
    <div>
      <h1 className="text-center font-bold text-2xl">
        Money Ledger
      </h1>

      <div className="flex items-start gap-8 mx-8 mt-10">
        <Balance transactions={transactions} />
        <Transactionhistory transactions={transactions} />
      </div>

      <Addtransaction onAddTransaction={addtransaction} />
    </div>
  )
}

export default Dashboard