import { useMemo, useState } from 'react'
import DashboardLayout from '../Components/layout/DashboardLayout'
import { useFinance } from '../context/FinanceContext'

function Income() {
  const { incomeTransactions, addIncome, totalIncome, formatINR, toAmount } =
    useFinance()

  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Bank Transfer',
    notes: '',
  })

  const highestSource = useMemo(() => {
    if (incomeTransactions.length === 0) return 'None'
    const topItem = incomeTransactions.reduce((prev, curr) =>
      toAmount(curr.amount) > toAmount(prev.amount) ? curr : prev
    )
    return topItem.source || 'None'
  }, [incomeTransactions, toAmount])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.source || !formData.amount) return

    addIncome(formData)

    setFormData({
      source: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Bank Transfer',
      notes: '',
    })
  }

  return (
    <DashboardLayout title="Income">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ================= LEFT COLUMN: ADD NEW INCOME ================= */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Add New Income
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Income Source */}
              <div>
                <label
                  htmlFor="source"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Income Source
                </label>
                <select
                  id="source"
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#5b3df5] transition cursor-pointer"
                >
                  <option value="" disabled>
                    Salary / Freelancing / Business
                  </option>
                  <option value="Salary">Salary</option>
                  <option value="Freelancing">Freelancing</option>
                  <option value="Business">Business</option>
                  <option value="Affiliate Income">Affiliate Income</option>
                  <option value="Part Time Work">Part Time Work</option>
                </select>
              </div>

              {/* Amount */}
              <div>
                <label
                  htmlFor="amount"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Amount
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  min="1"
                  step="any"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5b3df5] transition"
                />
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="date"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5b3df5] transition"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label
                  htmlFor="paymentMethod"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Payment Method
                </label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#5b3df5] transition cursor-pointer"
                >
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="notes"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Additional note..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5b3df5] transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-[#5b3df5] hover:bg-[#4a2ee0] text-white text-sm font-semibold rounded-xl transition cursor-pointer mt-2 shadow-sm"
              >
                Save Income
              </button>
            </form>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: SUMMARY & HISTORY ================= */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Top Card: Income Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-5">
              Income Summary
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                <span className="text-gray-500">This Month Income</span>
                <span className="font-bold text-gray-900 text-base">
                  {formatINR(totalIncome)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm pb-3 border-b border-gray-50">
                <span className="text-gray-500">Top Income Source</span>
                <span className="font-semibold text-[#5b3df5]">
                  {highestSource}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Total Transactions</span>
                <span className="font-semibold text-gray-900">
                  {incomeTransactions.length}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Card: Income History */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-5">
              Income History
            </h3>
            <div className="space-y-4">
              {incomeTransactions.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between pb-3 border-b border-gray-50 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {item.source}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.date} • {item.paymentMethod}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    +{formatINR(toAmount(item.amount))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Income
