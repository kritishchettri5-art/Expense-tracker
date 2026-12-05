
import React from 'react'

const Transactionhistory = ({ transactions }) => {
  return (
    <div>
      <nav className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 w-full shrink-0">

        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Transaction History
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600 text-sm cursor-pointer">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Description</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 rounded-r-lg">Type</th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-700 divide-y divide-gray-100">

              {transactions.map((trans) => {
                return (
                  <tr key={trans.id} className="hover:bg-gray-50 transition-colors">

                    <td className="px-4 py-4 font-medium text-gray-900">
                      {trans.description}
                    </td>

                    <td className="px-4 py-4 font-semibold">
                      Rs. {trans.amount}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {trans.date}
                    </td>

                    <td className="px-4 py-4 capitalize">
                      {trans.category}
                    </td>

                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${trans.type === "income"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                        }`}>
                        {trans.type}
                      </span>
                    </td>

                  </tr>
                );
              })}

            </tbody>
          </table>
        </div>
      </nav>
    </div>
  )
}

export default Transactionhistory
