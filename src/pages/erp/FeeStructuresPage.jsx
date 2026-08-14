import React, { useState } from "react";
import { Plus, CreditCard, Edit, Trash2 } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { getFeeStructures, saveFeeStructure } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const FeeStructuresPage = () => {
  const { showToast } = useToast();
  const [structures, setStructures] = useState(getFeeStructures());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    academicYear: "2026-27",
    class: "8",
    fees: [
      { feeType: "Tuition Fee", amount: 25000, frequency: "Quarterly" },
      { feeType: "Transport Fee", amount: 8000, frequency: "Quarterly" },
      { feeType: "Lab Fee", amount: 2000, frequency: "Yearly" },
      { feeType: "Exam Fee", amount: 1500, frequency: "Yearly" }
    ]
  });

  const handleOpenAdd = () => {
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    try {
      const updated = saveFeeStructure(formData);
      setStructures(updated);
      showToast("Fee structure configured successfully!", "success");
      setIsModalOpen(false);
    } catch (err) {
      showToast("Failed to save fee structure", "error");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Fee Structure Configurations</h1>
          <p className="text-xs text-slate-500 mt-1">Configure class-wise fee structures, tuition components, and payment frequencies.</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleOpenAdd}>
          Configure Fee Structure
        </Button>
      </div>

      {/* Structures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {structures.map((st) => (
          <Card key={st.id} className="space-y-4 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  {st.academicYear}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">Class {st.class} Fee Structure</h3>
              </div>
              <Badge variant="primary">{st.fees.length} Components</Badge>
            </div>

            <div className="border rounded-xl border-slate-200 overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-100 font-bold text-slate-700">
                  <tr>
                    <th className="p-2.5 border-b">Fee Particular</th>
                    <th className="p-2.5 border-b">Frequency</th>
                    <th className="p-2.5 border-b text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {st.fees.map((f, i) => (
                    <tr key={i}>
                      <td className="p-2.5 font-medium">{f.feeType}</td>
                      <td className="p-2.5 text-slate-500">{f.frequency}</td>
                      <td className="p-2.5 text-right font-bold text-slate-900">₹{f.amount.toLocaleString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-2 text-xs font-bold text-slate-900">
              <span>Total Estimated Applicable Fee:</span>
              <span className="text-base text-emerald-700">
                ₹{st.fees.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString("en-IN")}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Configure Fee Structure">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Academic Year" name="academicYear" value={formData.academicYear} onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })} required />
            <Select
              label="Select Class"
              name="class"
              value={formData.class}
              onChange={(e) => setFormData({ ...formData, class: e.target.value })}
              options={[
                { label: "Class 5", value: "5" },
                { label: "Class 6", value: "6" },
                { label: "Class 7", value: "7" },
                { label: "Class 8", value: "8" },
                { label: "Class 9", value: "9" },
                { label: "Class 10", value: "10" },
                { label: "Class 11", value: "11" }
              ]}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Fee Particulars</label>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between font-medium"><span>Tuition Fee</span><span>₹25,000 (Quarterly)</span></div>
              <div className="flex justify-between font-medium"><span>Transport Fee</span><span>₹8,000 (Quarterly)</span></div>
              <div className="flex justify-between font-medium"><span>Lab & Exam Fee</span><span>₹3,500 (Yearly)</span></div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Fee Structure</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
