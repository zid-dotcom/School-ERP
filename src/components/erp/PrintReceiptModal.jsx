import React from "react";
import { Modal } from "../common/Modal";
import { Button } from "../common/Button";
import { Printer, GraduationCap, CheckCircle2 } from "lucide-react";

export const PrintReceiptModal = ({ isOpen, onClose, payment }) => {
  if (!payment) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Payment Receipt — ${payment.receiptNo}`} maxWidth="max-w-2xl">
      <div className="space-y-6">
        
        {/* Printable Card Area */}
        <div className="printable-area bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-slate-800">
          
          {/* Receipt Header */}
          <div className="flex items-start justify-between pb-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-bold">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">GREEN VALLEY PUBLIC SCHOOL</h2>
                <p className="text-xs text-slate-500">124 Knowledge Corridor, Sector 62, New Delhi - 110001</p>
                <p className="text-xs text-slate-500">Phone: +91 (011) 2894-5000 | Email: accounts@gvps.edu.in</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-md inline-block mb-1">
                FEE PAYMENT RECEIPT
              </span>
              <p className="text-xs font-bold text-slate-900">{payment.receiptNo}</p>
              <p className="text-[11px] text-slate-500">Date: {payment.date}</p>
            </div>
          </div>

          {/* Student Info Box */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Student Name</span>
              <span className="font-bold text-slate-900 text-sm">{payment.studentName}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Student ID</span>
              <span className="font-bold text-slate-900 text-sm">{payment.studentId}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Class & Section</span>
              <span className="font-semibold text-slate-800">{payment.class}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Academic Session</span>
              <span className="font-semibold text-slate-800">2026–27</span>
            </div>
          </div>

          {/* Payment Breakdown Table */}
          <div className="border rounded-xl border-slate-200 overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-100 font-bold text-slate-700">
                <tr>
                  <th className="p-3 border-b">Fee Particulars</th>
                  <th className="p-3 border-b">Payment Method</th>
                  <th className="p-3 border-b">Transaction ID</th>
                  <th className="p-3 border-b text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                <tr>
                  <td className="p-3 font-semibold">{payment.feeType}</td>
                  <td className="p-3">{payment.paymentMethod}</td>
                  <td className="p-3 font-mono text-[11px] text-slate-600">{payment.transactionId}</td>
                  <td className="p-3 text-right font-bold text-emerald-700 text-sm">
                    ₹{Number(payment.amount).toLocaleString("en-IN")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Balance & Status Summary */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Status: Payment Verified & Received</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block">Remaining Balance:</span>
              <span className="text-sm font-bold text-rose-600">
                ₹{Number(payment.remainingBalance || 0).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {/* Authorized Signature Box */}
          <div className="pt-8 flex justify-between items-end border-t border-slate-200 text-xs text-slate-500">
            <div>
              <p className="text-[10px]">Note: Computer generated receipt. No physical stamp required.</p>
            </div>
            <div className="text-center">
              <div className="w-40 border-b border-slate-400 mb-1" />
              <span className="font-semibold text-slate-800">Authorized Accounts Signatory</span>
            </div>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 no-print">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handlePrint} icon={Printer}>
            Print Receipt
          </Button>
        </div>

      </div>
    </Modal>
  );
};
