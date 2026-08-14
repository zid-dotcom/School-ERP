import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Receipt, Printer, CheckCircle2, AlertTriangle, Calendar } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Table } from "../../components/common/Table";
import { getStudentFeeById, getPayments } from "../../services/storageService";
import { PaymentModal } from "../../components/erp/PaymentModal";
import { PrintReceiptModal } from "../../components/erp/PrintReceiptModal";

export const StudentFeeProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [studentFee, setStudentFee] = useState(getStudentFeeById(id));
  const payments = getPayments().filter((p) => p.studentId === id);

  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  if (!studentFee) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Student Fee Profile Not Found</h2>
        <Button variant="outline" onClick={() => navigate("/erp/fees")}>Return to Fee Management</Button>
      </div>
    );
  }

  const getStatusBadgeVariant = (st) => {
    switch (st) {
      case "Paid": return "success";
      case "Partially Paid": return "info";
      case "Overdue": return "danger";
      case "Pending": default: return "warning";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/erp/fees")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fee Directory</span>
        </button>

        {studentFee.outstanding > 0 && (
          <Button variant="primary" icon={CreditCard} onClick={() => setIsPayModalOpen(true)}>
            Collect / Pay Student Fees (₹{studentFee.outstanding.toLocaleString("en-IN")})
          </Button>
        )}
      </div>

      {/* Profile Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-400">{studentFee.studentId}</span>
            <Badge variant={getStatusBadgeVariant(studentFee.status)}>{studentFee.status}</Badge>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">{studentFee.studentName}</h1>
          <p className="text-xs text-slate-300">
            Class: <strong>{studentFee.class}</strong> | Academic Session: {studentFee.academicYear}
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 text-right">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Paid Amount</span>
            <span className="text-xl font-bold text-emerald-400">₹{studentFee.paidAmount.toLocaleString("en-IN")}</span>
          </div>
          <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 text-right">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Outstanding Balance</span>
            <span className="text-xl font-bold text-rose-400">₹{studentFee.outstanding.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {/* SUMMARY STATS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 text-center">
        <Card className="p-4 border border-slate-200">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Applicable</span>
          <h4 className="text-lg font-black text-slate-900 mt-1">₹{studentFee.totalFee.toLocaleString("en-IN")}</h4>
        </Card>
        <Card className="p-4 border border-slate-200">
          <span className="text-xs font-bold text-emerald-600 uppercase">Concession Discount</span>
          <h4 className="text-lg font-black text-emerald-600 mt-1">₹{studentFee.discount.toLocaleString("en-IN")}</h4>
        </Card>
        <Card className="p-4 border border-slate-200">
          <span className="text-xs font-bold text-rose-600 uppercase">Late Fee Fines</span>
          <h4 className="text-lg font-black text-rose-600 mt-1">₹{studentFee.lateFee.toLocaleString("en-IN")}</h4>
        </Card>
        <Card className="p-4 border border-slate-200">
          <span className="text-xs font-bold text-slate-700 uppercase">Net Payable Fee</span>
          <h4 className="text-lg font-black text-slate-900 mt-1">₹{studentFee.netFee.toLocaleString("en-IN")}</h4>
        </Card>
        <Card className="p-4 border border-slate-200">
          <span className="text-xs font-bold text-emerald-700 uppercase">Amount Paid</span>
          <h4 className="text-lg font-black text-emerald-700 mt-1">₹{studentFee.paidAmount.toLocaleString("en-IN")}</h4>
        </Card>
      </div>

      {/* INSTALLMENTS SCHEDULE TABLE */}
      <Card className="space-y-4 border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">Installment Schedule</h3>
          <span className="text-xs text-slate-500 font-semibold">4 Quarterly Installments</span>
        </div>

        <Table
          headers={[
            { label: "Term / Period" },
            { label: "Due Date" },
            { label: "Installment Amount" },
            { label: "Paid Amount" },
            { label: "Status" }
          ]}
        >
          {(studentFee.installments || []).map((inst) => (
            <tr key={inst.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{inst.term}</td>
              <td className="px-4 py-3 text-xs text-slate-600">{inst.dueDate}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">₹{inst.amount.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{inst.paid.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs">
                <Badge variant={getStatusBadgeVariant(inst.status)}>{inst.status}</Badge>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* FEE BREAKDOWN TABLE */}
      <Card className="space-y-4 border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">Fee Component Breakdown</h3>
        </div>

        <Table
          headers={[
            { label: "Fee Particular" },
            { label: "Due Date" },
            { label: "Total Amount" },
            { label: "Paid" },
            { label: "Pending Balance" },
            { label: "Status" }
          ]}
        >
          {(studentFee.feeBreakdown || []).map((b, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{b.type}</td>
              <td className="px-4 py-3 text-xs text-slate-600">{b.dueDate}</td>
              <td className="px-4 py-3 text-xs font-semibold text-slate-800">₹{b.total.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{b.paid.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-rose-600">₹{b.pending.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs">
                <Badge variant={getStatusBadgeVariant(b.status)}>{b.status}</Badge>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* PAYMENT RECEIPTS LIST */}
      <Card className="space-y-4 border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">Payment Transactions & Receipts</h3>
        </div>

        {payments.length > 0 ? (
          <div className="space-y-2">
            {payments.map((p) => (
              <div key={p.receiptNo} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">{p.receiptNo}</span>
                  <span className="text-slate-500">{p.feeType} • Paid via {p.paymentMethod} on {p.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-emerald-700 text-base">₹{p.amount.toLocaleString("en-IN")}</span>
                  <Button size="sm" variant="outline" icon={Printer} onClick={() => setSelectedReceipt(p)}>
                    Print Receipt
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400">No payment receipts issued yet for this student.</p>
        )}
      </Card>

      {/* MODALS */}
      {isPayModalOpen && (
        <PaymentModal
          isOpen={isPayModalOpen}
          onClose={() => setIsPayModalOpen(false)}
          studentFee={studentFee}
          onSuccess={() => {
            setStudentFee(getStudentFeeById(id));
            setIsPayModalOpen(false);
          }}
        />
      )}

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
