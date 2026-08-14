import React, { useState } from "react";
import { Search, Printer, History, CreditCard } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Select } from "../../components/common/Select";
import { getPayments } from "../../services/storageService";
import { PrintReceiptModal } from "../../components/erp/PrintReceiptModal";

export const PaymentsPage = () => {
  const [payments, setPayments] = useState(getPayments());
  const [searchTerm, setSearchTerm] = useState("");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const filteredPayments = payments.filter((p) => {
    const matchesMethod = methodFilter === "All" || p.paymentMethod === methodFilter;
    const matchesSearch =
      p.receiptNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMethod && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Payment History & Receipts</h1>
          <p className="text-xs text-slate-500 mt-1">Audit log of all student fee transactions, receipt numbers, and payment modes.</p>
        </div>
      </div>

      {/* Filter Card */}
      <Card className="p-4 border border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search receipt no or student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 outline-none focus:border-emerald-500"
            />
          </div>

          <Select
            label=""
            name="methodFilter"
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            options={[
              { label: "All Payment Methods", value: "All" },
              { label: "UPI", value: "UPI" },
              { label: "Credit / Debit Card", value: "Card" },
              { label: "Net Banking", value: "Net Banking" },
              { label: "Cash", value: "Cash" }
            ]}
          />
        </div>
      </Card>

      {/* Payment Table */}
      <Table
        headers={[
          { label: "Receipt No" },
          { label: "Student Name" },
          { label: "Class" },
          { label: "Fee Particulars" },
          { label: "Amount Paid" },
          { label: "Payment Mode" },
          { label: "Payment Date" },
          { label: "Status" },
          { label: "Action", className: "text-right" }
        ]}
      >
        {filteredPayments.map((p) => (
          <tr key={p.receiptNo} className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 font-mono font-bold text-xs text-slate-900">{p.receiptNo}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{p.studentName}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{p.class}</td>
            <td className="px-4 py-3 text-xs text-slate-700">{p.feeType}</td>
            <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{p.amount.toLocaleString("en-IN")}</td>
            <td className="px-4 py-3 text-xs font-semibold text-slate-600">{p.paymentMethod}</td>
            <td className="px-4 py-3 text-xs text-slate-500">{p.date}</td>
            <td className="px-4 py-3 text-xs"><Badge variant="success">Success</Badge></td>
            <td className="px-4 py-3 text-right">
              <button
                onClick={() => setSelectedReceipt(p)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg text-emerald-700 hover:bg-emerald-50 border border-emerald-200 transition-colors"
              >
                Print Receipt
              </button>
            </td>
          </tr>
        ))}
      </Table>

      {/* PRINT RECEIPT MODAL */}
      {selectedReceipt && (
        <PrintReceiptModal
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          payment={selectedReceipt}
        />
      )}

    </div>
  );
};
