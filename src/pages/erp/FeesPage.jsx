import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, CreditCard, Eye, Plus, DollarSign, Percent, AlertCircle } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Select } from "../../components/common/Select";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { getStudentFees, updateStudentFeeProfile } from "../../services/storageService";
import { PaymentModal } from "../../components/erp/PaymentModal";
import { useToast } from "../../context/ToastContext";

export const FeesPage = () => {
  const { showToast } = useToast();

  const [studentFees, setStudentFees] = useState(getStudentFees());
  const [searchTerm, setSearchTerm] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal States
  const [selectedStudentForPay, setSelectedStudentForPay] = useState(null);
  const [discountModalStudent, setDiscountModalStudent] = useState(null);
  const [discountVal, setDiscountVal] = useState("0");
  const [lateFeeVal, setLateFeeVal] = useState("0");

  const handleOpenDiscountModal = (feeRecord) => {
    setDiscountModalStudent(feeRecord);
    setDiscountVal(String(feeRecord.discount || 0));
    setLateFeeVal(String(feeRecord.lateFee || 0));
  };

  const handleSaveDiscount = (e) => {
    e.preventDefault();
    if (!discountModalStudent) return;
    try {
      const updated = updateStudentFeeProfile(
        discountModalStudent.studentId,
        discountVal,
        lateFeeVal
      );
      setStudentFees(updated);
      showToast(`Fee profile updated for ${discountModalStudent.studentName}!`, "success");
      setDiscountModalStudent(null);
    } catch (err) {
      showToast("Failed to update fee record", "error");
    }
  };

  // Filter logic
  const filteredFees = studentFees.filter((f) => {
    const matchesClass = classFilter === "All" || f.class.includes(classFilter);
    const matchesStatus = statusFilter === "All" || f.status === statusFilter;
    const matchesSearch =
      f.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesStatus && matchesSearch;
  });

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
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Student Fee Management</h1>
          <p className="text-xs text-slate-500 mt-1">Automatic fee calculation, discount concessions, late fees, and installment tracking.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/erp/fees/structures">
            <Button variant="outline" icon={CreditCard}>Fee Structures</Button>
          </Link>
          <Link to="/erp/fees/payments">
            <Button variant="primary">Payment History</Button>
          </Link>
        </div>
      </div>

      {/* Search & Filters Card */}
      <Card className="p-4 border border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search student name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 outline-none focus:border-emerald-500"
            />
          </div>

          <Select
            label=""
            name="classFilter"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            options={[
              { label: "All Classes", value: "All" },
              { label: "Class 5", value: "5" },
              { label: "Class 6", value: "6" },
              { label: "Class 7", value: "7" },
              { label: "Class 8", value: "8" },
              { label: "Class 9", value: "9" },
              { label: "Class 10", value: "10" },
              { label: "Class 11", value: "11" }
            ]}
          />

          <Select
            label=""
            name="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { label: "All Statuses", value: "All" },
              { label: "Paid", value: "Paid" },
              { label: "Partially Paid", value: "Partially Paid" },
              { label: "Pending", value: "Pending" },
              { label: "Overdue", value: "Overdue" }
            ]}
          />
        </div>
      </Card>

      {/* Main Fee Table */}
      <Table
        headers={[
          { label: "Student ID" },
          { label: "Student Name" },
          { label: "Class" },
          { label: "Total Fee" },
          { label: "Discount" },
          { label: "Late Fee" },
          { label: "Net Fee" },
          { label: "Amount Paid" },
          { label: "Outstanding" },
          { label: "Status" },
          { label: "Actions", className: "text-right" }
        ]}
      >
        {filteredFees.map((f) => (
          <tr key={f.studentId} className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{f.studentId}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{f.studentName}</td>
            <td className="px-4 py-3 text-xs text-slate-600">Class {f.class}</td>
            <td className="px-4 py-3 text-xs font-medium text-slate-700">₹{f.totalFee.toLocaleString("en-IN")}</td>
            <td className="px-4 py-3 text-xs text-emerald-600 font-semibold">
              {f.discount > 0 ? `-₹${f.discount.toLocaleString("en-IN")}` : "₹0"}
            </td>
            <td className="px-4 py-3 text-xs text-rose-600 font-semibold">
              {f.lateFee > 0 ? `+₹${f.lateFee.toLocaleString("en-IN")}` : "₹0"}
            </td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">₹{f.netFee.toLocaleString("en-IN")}</td>
            <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{f.paidAmount.toLocaleString("en-IN")}</td>
            <td className="px-4 py-3 text-xs font-bold text-rose-600">₹{f.outstanding.toLocaleString("en-IN")}</td>
            <td className="px-4 py-3 text-xs">
              <Badge variant={getStatusBadgeVariant(f.status)}>{f.status}</Badge>
            </td>
            <td className="px-4 py-3 text-right">
              <div className="flex items-center justify-end gap-1.5">
                {f.outstanding > 0 && (
                  <button
                    onClick={() => setSelectedStudentForPay(f)}
                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-2xs"
                  >
                    Collect Fee
                  </button>
                )}
                <button
                  onClick={() => handleOpenDiscountModal(f)}
                  className="p-1 rounded-lg text-slate-500 hover:text-purple-600 hover:bg-purple-50 text-xs font-semibold"
                  title="Adjust Discount / Late Fee"
                >
                  Adjust
                </button>
                <Link to={`/erp/fees/student/${f.studentId}`}>
                  <button className="p-1 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50">
                    <Eye className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {/* DISCOUNT & LATE FEE ADJUSTMENT MODAL */}
      {discountModalStudent && (
        <Modal
          isOpen={!!discountModalStudent}
          onClose={() => setDiscountModalStudent(null)}
          title={`Adjust Fee Concession — ${discountModalStudent.studentName}`}
        >
          <form onSubmit={handleSaveDiscount} className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1">
              <p>Base Applicable Fee: <strong>₹{discountModalStudent.totalFee.toLocaleString("en-IN")}</strong></p>
              <p>Current Amount Paid: <strong>₹{discountModalStudent.paidAmount.toLocaleString("en-IN")}</strong></p>
            </div>

            <Input
              label="Discount / Concession Amount (₹)"
              name="discountVal"
              type="number"
              value={discountVal}
              onChange={(e) => setDiscountVal(e.target.value)}
              placeholder="e.g. 2500"
            />

            <Input
              label="Late Fee Fine (₹)"
              name="lateFeeVal"
              type="number"
              value={lateFeeVal}
              onChange={(e) => setLateFeeVal(e.target.value)}
              placeholder="e.g. 500"
            />

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <Button variant="outline" onClick={() => setDiscountModalStudent(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Recalculate & Save</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* SIMULATED PAYMENT MODAL */}
      {selectedStudentForPay && (
        <PaymentModal
          isOpen={!!selectedStudentForPay}
          onClose={() => setSelectedStudentForPay(null)}
          studentFee={selectedStudentForPay}
          onSuccess={() => {
            setStudentFees(getStudentFees());
            setSelectedStudentForPay(null);
          }}
        />
      )}

    </div>
  );
};
