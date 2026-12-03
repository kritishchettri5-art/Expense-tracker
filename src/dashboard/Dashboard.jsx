import React from 'react'
import Addtransaction from './Addtransaction'
import Balance from './Balance'
import Transaction from './Transactionhistory'
import { useState } from 'react'

const Dashboard = () => {
  const [transaction, setTransaction] = useState([]);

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
        <Balance />
        <Transaction />
      </div>

      <Addtransaction onAddTransaction={addtransaction} />
    </div>
  )
}

export default Dashboard