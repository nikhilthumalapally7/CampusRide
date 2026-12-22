
import { CreditCard, CheckCircle, Clock, Download, Receipt } from "lucide-react";

function Payments() {
  const payments = [
    {
      id: "CRPAY2026001",
      semester: "Semester 1",
      amount: "₹25,000",
      date: "10 December 2026",
      status: "Paid",
    },
    {
      id: "CRPAY2026002",
      semester: "Semester 2",
      amount: "₹25,000",
      date: "Pending",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <p className="text-blue-600 font-semibold mb-2">FINANCIAL OVERVIEW</p>
          <h1 className="text-3xl font-bold text-slate-900">Payments</h1>
          <p className="text-slate-500 mt-2">
            View your transport fee and payment history.
          </p>
        </div>

        {/* Payment Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <CreditCard className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Total Transport Fee</p>
            <h2 className="text-2xl font-bold mt-2">₹50,000</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <CheckCircle className="text-green-600 mb-4" size={30} />
            <p className="text-slate-500">Amount Paid</p>
            <h2 className="text-2xl font-bold text-green-600 mt-2">₹25,000</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <Clock className="text-amber-500 mb-4" size={30} />
            <p className="text-slate-500">Pending Amount</p>
            <h2 className="text-2xl font-bold text-amber-600 mt-2">₹25,000</h2>
          </div>

        </div>

        {/* Payment History */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-bold">Payment History</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="p-5">Transaction ID</th>
                  <th className="p-5">Semester</th>
                  <th className="p-5">Amount</th>
                  <th className="p-5">Date</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Receipt</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-t border-slate-100">
                    <td className="p-5 font-medium">{payment.id}</td>
                    <td className="p-5">{payment.semester}</td>
                    <td className="p-5 font-semibold">{payment.amount}</td>
                    <td className="p-5 text-slate-500">{payment.date}</td>
                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="p-5">
                      {payment.status === "Paid" ? (
                        <button className="text-blue-600 hover:text-blue-800">
                          <Download size={20} />
                        </button>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-3">
          <Receipt className="text-blue-600 shrink-0" />
          <p className="text-sm text-blue-800">
            Payment records shown here are sample data. Online payment and receipt generation will be integrated later.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Payments;
