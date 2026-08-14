import React, { useState } from "react";
import { Modal } from "../common/Modal";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Select } from "../common/Select";
import { CreditCard, QrCode, Building, Wallet, CheckCircle2, ShieldCheck } from "lucide-react";
import { processPayment } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const PaymentModal = ({ isOpen, onClose, studentFee, onSuccess }) => {
  const { showToast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [feeType, setFeeType] = useState("Tuition & Transport Fee");
  const [amount, setAmount] = useState(
    studentFee ? String(Math.min(10000, studentFee.outstanding || 10000)) : "10000"
  );
  const [loading, setLoading] = useState(false);
  const [completedPayment, setCompletedPayment] = useState(null);

  if (!studentFee) return null;

  const handlePayment = (e) => {
    e.preventDefault();
    const payNum = Number(amount);
    if (isNaN(payNum) || payNum <= 0) {
      showToast("Please enter a valid payment amount.", "error");
      return;
    }
    if (payNum > studentFee.outstanding) {
      showToast(`Amount cannot exceed outstanding balance of ₹${studentFee.outstanding.toLocaleString("en-IN")}`, "error");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const paymentRecord = processPayment({
          studentId: studentFee.studentId,
          feeType,
          amount: payNum,
          paymentMethod
        });
        setCompletedPayment(paymentRecord);
        showToast(`Payment of ₹${payNum.toLocaleString("en-IN")} successful! Receipt No: ${paymentRecord.receiptNo}`, "success");
        if (onSuccess) onSuccess(paymentRecord);
      } catch (err) {
        showToast(err.message || "Payment processing failed", "error");
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  const handleClose = () => {
    setCompletedPayment(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={`Fee Payment & Collection — ${studentFee.studentName}`} maxWidth="max-w-xl">
      {completedPayment ? (
        <div className="text-center py-6 space-y-4 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Payment Successful</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">₹{completedPayment.amount.toLocaleString("en-IN")}</h3>
            <p className="text-xs text-slate-500 mt-1">Receipt No: <strong className="text-slate-800">{completedPayment.receiptNo}</strong></p>
            <p className="text-xs text-slate-500">Transaction ID: {completedPayment.transactionId}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl text-xs space-y-1.5 border border-slate-200 text-left">
            <div className="flex justify-between"><span>Student Name:</span><span className="font-semibold text-slate-800">{completedPayment.studentName}</span></div>
            <div className="flex justify-between"><span>Class:</span><span className="font-semibold text-slate-800">{completedPayment.class}</span></div>
            <div className="flex justify-between"><span>Payment Method:</span><span className="font-semibold text-slate-800">{completedPayment.paymentMethod}</span></div>
            <div className="flex justify-between"><span>Remaining Balance:</span><span className="font-bold text-rose-600">₹{completedPayment.remainingBalance.toLocaleString("en-IN")}</span></div>
          </div>
          <div className="pt-2">
            <Button variant="primary" className="w-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePayment} className="space-y-5">
          {/* Summary Box */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block">Student: {studentFee.studentName} ({studentFee.class})</span>
              <span className="text-slate-300 block font-medium">Total Net Fee: ₹{studentFee.netFee.toLocaleString("en-IN")}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block">Outstanding</span>
              <span className="text-lg font-bold text-rose-400">₹{studentFee.outstanding.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700">Select Payment Method</label>
            <div className="grid grid-cols-4 gap-2 text-xs">
              {[
                { id: "UPI", label: "UPI", icon: QrCode },
                { id: "Card", label: "Card", icon: CreditCard },
                { id: "Net Banking", label: "NetBanking", icon: Building },
                { id: "Cash", label: "Cash", icon: Wallet }
              ].map((m) => {
                const IconC = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                      paymentMethod === m.id
                        ? "bg-emerald-50 border-emerald-600 text-emerald-700 font-bold"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <IconC className="w-4 h-4" />
                    <span className="text-[11px]">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Select
            label="Fee Component"
            name="feeType"
            value={feeType}
            onChange={(e) => setFeeType(e.target.value)}
            options={[
              { label: "Tuition & Transport Fee", value: "Tuition & Transport Fee" },
              { label: "Tuition Fee Quarter", value: "Tuition Fee Quarter" },
              { label: "Exam & Lab Fee", value: "Exam & Lab Fee" },
              { label: "Full Outstanding Balance", value: "Full Outstanding Balance" }
            ]}
          />

          <Input
            label="Payment Amount (₹)"
            name="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter payment amount"
            required
          />

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Frontend Simulated Payment Portal — Updates student fee record and generates receipt instantly.</span>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={loading} icon={CreditCard}>
              Confirm Fee Collection (₹{Number(amount || 0).toLocaleString("en-IN")})
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
