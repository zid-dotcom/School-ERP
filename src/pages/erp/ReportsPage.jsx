import React, { useState } from "react";
import { Download, FileBarChart, Filter, Search, Table as TableIcon } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Select } from "../../components/common/Select";
import { Table } from "../../components/common/Table";
import { exportToCSV } from "../../services/exportService";
import { getStudentFees, getStudents, getPayments } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const ReportsPage = () => {
  const { showToast } = useToast();

  const [activeReport, setActiveReport] = useState("feeCollection");
  const [classFilter, setClassFilter] = useState("All");

  const studentFees = getStudentFees();
  const students = getStudents();
  const payments = getPayments();

  // 1. Fee Collection Data
  const feeCollectionData = studentFees
    .filter(f => classFilter === "All" || f.class.includes(classFilter))
    .map(f => ({
      StudentID: f.studentId,
      StudentName: f.studentName,
      Class: f.class,
      TotalFee: f.totalFee,
      Discount: f.discount,
      NetFee: f.netFee,
      AmountPaid: f.paidAmount,
      Outstanding: f.outstanding,
      Status: f.status
    }));

  // 2. Pending Fee Data
  const pendingFeeData = studentFees
    .filter(f => f.outstanding > 0 && (classFilter === "All" || f.class.includes(classFilter)))
    .map(f => ({
      StudentID: f.studentId,
      StudentName: f.studentName,
      Class: f.class,
      NetFee: f.netFee,
      AmountPaid: f.paidAmount,
      PendingAmount: f.outstanding,
      Status: f.status
    }));

  // 3. Student Directory Data
  const studentDirectoryData = students
    .filter(s => classFilter === "All" || s.class === classFilter)
    .map(s => ({
      StudentID: s.id,
      Name: s.name,
      Class: `${s.class}-${s.section}`,
      Gender: s.gender,
      ParentName: s.parentName,
      Phone: s.phone,
      Transport: s.transport,
      Status: s.status || "Active"
    }));

  // 4. Payment History Data
  const paymentHistoryData = payments
    .filter(p => classFilter === "All" || p.class.includes(classFilter))
    .map(p => ({
      ReceiptNo: p.receiptNo,
      StudentID: p.studentId,
      StudentName: p.studentName,
      Class: p.class,
      FeeType: p.feeType,
      AmountPaid: p.amount,
      PaymentMethod: p.paymentMethod,
      Date: p.date
    }));

  const handleExport = () => {
    let exportData = [];
    let filename = "report";

    if (activeReport === "feeCollection") {
      exportData = feeCollectionData;
      filename = "Fee_Collection_Report";
    } else if (activeReport === "pendingFees") {
      exportData = pendingFeeData;
      filename = "Pending_Fees_Report";
    } else if (activeReport === "students") {
      exportData = studentDirectoryData;
      filename = "Student_Directory_Report";
    } else if (activeReport === "payments") {
      exportData = paymentHistoryData;
      filename = "Payment_History_Report";
    }

    exportToCSV(exportData, filename);
    showToast(`Report exported to ${filename}.csv successfully!`, "success");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Reports & Export Data</h1>
          <p className="text-xs text-slate-500 mt-1">Generate comprehensive fee, attendance, and student reports with 1-click CSV download.</p>
        </div>
        <Button variant="primary" icon={Download} onClick={handleExport}>
          Export CSV Report
        </Button>
      </div>

      {/* Selector & Filter Card */}
      <Card className="p-4 border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Select Report Type"
            name="activeReport"
            value={activeReport}
            onChange={(e) => setActiveReport(e.target.value)}
            options={[
              { label: "Fee Collection Summary Report", value: "feeCollection" },
              { label: "Outstanding Pending Fees Report", value: "pendingFees" },
              { label: "Student Master Directory", value: "students" },
              { label: "Payment Transaction History", value: "payments" }
            ]}
          />

          <Select
            label="Filter by Class"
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
        </div>
      </Card>

      {/* REPORT DATA DISPLAY */}
      {activeReport === "feeCollection" && (
        <Table
          headers={[
            { label: "Student ID" },
            { label: "Student Name" },
            { label: "Class" },
            { label: "Net Fee" },
            { label: "Amount Paid" },
            { label: "Outstanding" },
            { label: "Status" }
          ]}
        >
          {feeCollectionData.map((row) => (
            <tr key={row.StudentID} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono font-bold text-xs">{row.StudentID}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{row.StudentName}</td>
              <td className="px-4 py-3 text-xs text-slate-600">Class {row.Class}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">₹{row.NetFee.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{row.AmountPaid.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-rose-600">₹{row.Outstanding.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs">{row.Status}</td>
            </tr>
          ))}
        </Table>
      )}

      {activeReport === "pendingFees" && (
        <Table
          headers={[
            { label: "Student ID" },
            { label: "Student Name" },
            { label: "Class" },
            { label: "Net Fee" },
            { label: "Amount Paid" },
            { label: "Outstanding Due" },
            { label: "Status" }
          ]}
        >
          {pendingFeeData.map((row) => (
            <tr key={row.StudentID} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono font-bold text-xs">{row.StudentID}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{row.StudentName}</td>
              <td className="px-4 py-3 text-xs text-slate-600">Class {row.Class}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">₹{row.NetFee.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{row.AmountPaid.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs font-bold text-rose-600">₹{row.PendingAmount.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs">{row.Status}</td>
            </tr>
          ))}
        </Table>
      )}

      {activeReport === "students" && (
        <Table
          headers={[
            { label: "Student ID" },
            { label: "Name" },
            { label: "Class" },
            { label: "Gender" },
            { label: "Parent Name" },
            { label: "Contact Phone" },
            { label: "Transport" }
          ]}
        >
          {studentDirectoryData.map((row) => (
            <tr key={row.StudentID} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono font-bold text-xs">{row.StudentID}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{row.Name}</td>
              <td className="px-4 py-3 text-xs text-slate-600">Class {row.Class}</td>
              <td className="px-4 py-3 text-xs">{row.Gender}</td>
              <td className="px-4 py-3 text-xs text-slate-700">{row.ParentName}</td>
              <td className="px-4 py-3 text-xs text-slate-600">{row.Phone}</td>
              <td className="px-4 py-3 text-xs">{row.Transport}</td>
            </tr>
          ))}
        </Table>
      )}

      {activeReport === "payments" && (
        <Table
          headers={[
            { label: "Receipt No" },
            { label: "Student ID" },
            { label: "Student Name" },
            { label: "Class" },
            { label: "Fee Particulars" },
            { label: "Amount Paid" },
            { label: "Payment Mode" },
            { label: "Date" }
          ]}
        >
          {paymentHistoryData.map((row) => (
            <tr key={row.ReceiptNo} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono font-bold text-xs">{row.ReceiptNo}</td>
              <td className="px-4 py-3 font-mono text-xs">{row.StudentID}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{row.StudentName}</td>
              <td className="px-4 py-3 text-xs text-slate-600">{row.Class}</td>
              <td className="px-4 py-3 text-xs text-slate-700">{row.FeeType}</td>
              <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{row.AmountPaid.toLocaleString("en-IN")}</td>
              <td className="px-4 py-3 text-xs">{row.PaymentMethod}</td>
              <td className="px-4 py-3 text-xs text-slate-500">{row.Date}</td>
            </tr>
          ))}
        </Table>
      )}

    </div>
  );
};
