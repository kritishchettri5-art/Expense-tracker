import React from 'react'

const Transactionhistory = ({ transactions }) => {
  return (
    <div>
      <nav className="bg-blue-500 rounded-md text-white p-6 w-120 shrink-0">
        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((trans) => {
              return (
                <tr key={trans.id}>
                  <td>{trans.description}</td>
                  <td>{trans.amount}</td>
                  <td>{trans.date}</td>
                  <td>{trans.category}</td>
                  <td>{trans.type}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </nav>
    </div>
  )
}

export default Transactionhistory