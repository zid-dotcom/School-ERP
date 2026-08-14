import React, { useState } from "react";
import { Settings, Save, RefreshCw, Database } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { useToast } from "../../context/ToastContext";

export const SettingsPage = () => {
  const { showToast } = useToast();

  const [schoolName, setSchoolName] = useState("Green Valley Public School");
  const [affiliationNo, setAffiliationNo] = useState("1630982");
  const [academicYear, setAcademicYear] = useState("2026-27");
  const [currency, setCurrency] = useState("INR (₹)");

  const handleSave = (e) => {
    e.preventDefault();
    showToast("ERP Configuration saved successfully!", "success");
  };

  const handleResetData = () => {
    if (window.confirm("Reset all localStorage data back to default dummy seed records?")) {
      localStorage.clear();
      showToast("Storage cleared! Refreshing application...", "info");
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">ERP System Settings</h1>
        <p className="text-xs text-slate-500 mt-1">Configure school details, academic session parameters, and data state.</p>
      </div>

      <Card className="p-6 space-y-6 border border-slate-200">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">School Information & Preferences</h3>
        
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="School Name" name="schoolName" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} required />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="CBSE Affiliation Number" name="affiliationNo" value={affiliationNo} onChange={(e) => setAffiliationNo(e.target.value)} required />
            <Select
              label="Active Academic Session"
              name="academicYear"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              options={[
                { label: "2026–27 (Current Active)", value: "2026-27" },
                { label: "2025–26", value: "2025-26" },
                { label: "2027–28", value: "2027-28" }
              ]}
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" icon={Save}>
              Save ERP Preferences
            </Button>
          </div>
        </form>
      </Card>

      <Card className="p-6 space-y-4 border border-rose-200 bg-rose-50/40">
        <h3 className="text-base font-bold text-rose-900 border-b border-rose-100 pb-3 flex items-center gap-2">
          <Database className="w-5 h-5 text-rose-600" />
          <span>Local Storage & Demo Seed Data</span>
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          The application uses browser <code className="bg-white px-1.5 py-0.5 rounded text-rose-700 font-mono">localStorage</code> to persist student records, payments, fee structures, notices, and admission applications. Click below to reset all mock data back to factory defaults.
        </p>

        <div className="pt-2">
          <Button variant="danger" icon={RefreshCw} onClick={handleResetData}>
            Reset All LocalStorage Demo Data
          </Button>
        </div>
      </Card>

    </div>
  );
};
