import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  Building2,
  DollarSign,
  AlertCircle,
  CalendarCheck,
  TrendingUp,
  CreditCard,
  History,
  Award,
  Bell,
  ArrowUpRight,
  Eye,
  CheckCircle2,
  Calendar
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription } from "../../components/common/Card";
import { Badge } from "../../components/common/Badge";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { useAuth } from "../../context/AuthContext";
import {
  getStudents,
  getTeachers,
  getClasses,
  getStudentFees,
  getPayments,
  getNotices,
  getEvents
} from "../../services/storageService";
import { PaymentModal } from "../../components/erp/PaymentModal";
import { PrintReceiptModal } from "../../components/erp/PrintReceiptModal";

export const DashboardPage = () => {
  const { user } = useAuth();
  const role = user?.role || "Admin";

  const students = getStudents();
  const teachers = getTeachers();
  const classes = getClasses();
  const studentFees = getStudentFees();
  const payments = getPayments();
  const notices = getNotices().slice(0, 4);
  const events = getEvents().slice(0, 3);

  // States for Modals
  const [selectedStudentForPay, setSelectedStudentForPay] = useState(null);
  const [selectedPaymentForReceipt, setSelectedPaymentForReceipt] = useState(null);

  // Admin Calculations
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalClasses = classes.length;
  const totalFeeCollected = studentFees.reduce((acc, f) => acc + (f.paidAmount || 0), 0);
  const totalPendingFees = studentFees.reduce((acc, f) => acc + (f.outstanding || 0), 0);
  const todayAttendance = 95.2;

  // Chart Data
  const monthlyFeeData = [
    { month: "Apr", collection: 145000 },
    { month: "May", collection: 98000 },
    { month: "Jun", collection: 62000 },
    { month: "Jul", collection: 125000 },
    { month: "Aug", collection: 55000 }
  ];

  const enrollmentData = [
    { class: "Class 5", count: 38 },
    { class: "Class 6", count: 40 },
    { class: "Class 7", count: 41 },
    { class: "Class 8", count: 81 },
    { class: "Class 9", count: 45 },
    { class: "Class 10", count: 44 },
    { class: "Class 11", count: 36 }
  ];

  const pieData = [
    { name: "Paid Fees", value: totalFeeCollected, color: "#10b981" },
    { name: "Pending Fees", value: totalPendingFees, color: "#f43f5e" }
  ];

  // PARENT & STUDENT ROLE PORTAL VIEW
  if (role === "Parent" || role === "Student") {
    const parentFeeRecord = studentFees.find(f => f.studentId === (user.studentId || "GV001")) || studentFees[0];
    const studentInfo = students.find(s => s.id === (user.studentId || "GV001")) || students[0];

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
            />
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">{role} Portal</span>
              <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
              <p className="text-xs text-slate-300">
                Student: <strong>{studentInfo.name}</strong> ({studentInfo.class}-{studentInfo.section}) | ID: {studentInfo.id}
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            className="font-bold shrink-0"
            icon={CreditCard}
            onClick={() => setSelectedStudentForPay(parentFeeRecord)}
          >
            Pay Student Fees
          </Button>
        </div>

        {/* Quick Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className="space-y-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase">Attendance Record</span>
            <div className="text-2xl font-black text-emerald-600">94.5%</div>
            <p className="text-[11px] text-slate-500">Present 42 out of 45 working days</p>
          </Card>

          <Card className="space-y-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase">Total Net Fee (2026–27)</span>
            <div className="text-2xl font-black text-slate-900">₹{parentFeeRecord.netFee.toLocaleString("en-IN")}</div>
            <p className="text-[11px] text-slate-500">Includes Tuition & Transport</p>
          </Card>

          <Card className="space-y-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase">Outstanding Balance</span>
            <div className="text-2xl font-black text-rose-600">₹{parentFeeRecord.outstanding.toLocaleString("en-IN")}</div>
            <div className="pt-1">
              <Button size="sm" variant="danger" onClick={() => setSelectedStudentForPay(parentFeeRecord)}>
                Pay Now
              </Button>
            </div>
          </Card>
        </div>

        {/* Recent Payment Receipts & Notices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="space-y-4">
            <CardHeader className="mb-2">
              <CardTitle>Recent Fee Payment Receipts</CardTitle>
            </CardHeader>
            <div className="space-y-2">
              {payments.filter(p => p.studentId === studentInfo.id).map(p => (
                <div key={p.receiptNo} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">{p.receiptNo}</span>
                    <span className="text-slate-500">{p.feeType} • {p.date}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-700 block">₹{p.amount.toLocaleString("en-IN")}</span>
                    <button
                      onClick={() => setSelectedPaymentForReceipt(p)}
                      className="text-[11px] font-semibold text-emerald-600 hover:underline"
                    >
                      Print Receipt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <CardHeader className="mb-2">
              <CardTitle>School Circulars & Notices</CardTitle>
            </CardHeader>
            <div className="space-y-2">
              {notices.map(n => (
                <div key={n.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span className="font-bold text-emerald-700">{n.audience}</span>
                    <span>{n.date}</span>
                  </div>
                  <h5 className="font-bold text-slate-900">{n.title}</h5>
                  <p className="text-slate-500 line-clamp-2">{n.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Payment & Receipt Modals */}
        {selectedStudentForPay && (
          <PaymentModal
            isOpen={!!selectedStudentForPay}
            onClose={() => setSelectedStudentForPay(null)}
            studentFee={selectedStudentForPay}
          />
        )}

        {selectedPaymentForReceipt && (
          <PrintReceiptModal
            isOpen={!!selectedPaymentForReceipt}
            onClose={() => setSelectedPaymentForReceipt(null)}
            payment={selectedPaymentForReceipt}
          />
        )}
      </div>
    );
  }

  // TEACHER ROLE PORTAL VIEW
  if (role === "Teacher") {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500" />
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Faculty Portal</span>
              <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
              <p className="text-xs text-slate-300">Class Teacher: <strong>Class 8-A</strong> | Subject: Mathematics</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/erp/attendance"><Button variant="primary">Mark Attendance</Button></Link>
            <Link to="/erp/results"><Button variant="outline" className="bg-white/10 text-white">Enter Marks</Button></Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Assigned Class Students</span>
            <div className="text-3xl font-extrabold text-slate-900">42 Students</div>
            <p className="text-xs text-slate-500">Class 8-A Room 204</p>
          </Card>
          <Card className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Today's Attendance</span>
            <div className="text-3xl font-extrabold text-emerald-600">38 Present</div>
            <p className="text-xs text-slate-500">2 Absent, 2 Late</p>
          </Card>
          <Card className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Upcoming Exam</span>
            <div className="text-3xl font-extrabold text-purple-600">Mid-Term 2026</div>
            <p className="text-xs text-slate-500">Math Paper on Sep 12</p>
          </Card>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD VIEW
  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Admin Overview Dashboard</h1>
          <p className="text-xs text-slate-500 mt-1">Real-time school metrics, statistics, fee analytics, and student records.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/erp/fees"><Button variant="primary" icon={CreditCard}>Fee Management</Button></Link>
          <Link to="/erp/students"><Button variant="outline" icon={Users}>Add Student</Button></Link>
        </div>
      </div>

      {/* 6 STATISTICAL SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        
        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <Users className="w-5 h-5 text-emerald-600" />
            <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">+4 New</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Total Students</span>
            <h3 className="text-2xl font-black text-slate-900">{totalStudents}</h3>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <UserCheck className="w-5 h-5 text-sky-600" />
            <span className="text-[10px] font-bold uppercase text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Total Faculty</span>
            <h3 className="text-2xl font-black text-slate-900">{totalTeachers}</h3>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <Building2 className="w-5 h-5 text-purple-600" />
            <span className="text-[10px] font-bold uppercase text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">Sections</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Total Classes</span>
            <h3 className="text-2xl font-black text-slate-900">{totalClasses}</h3>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Collection</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Fee Collected</span>
            <h3 className="text-xl font-black text-emerald-600">₹{(totalFeeCollected / 1000).toFixed(0)}k</h3>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <AlertCircle className="w-5 h-5 text-rose-600" />
            <span className="text-[10px] font-bold uppercase text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">Due</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Pending Fees</span>
            <h3 className="text-xl font-black text-rose-600">₹{(totalPendingFees / 1000).toFixed(0)}k</h3>
          </div>
        </Card>

        <Card className="p-4 space-y-2 border border-slate-200">
          <div className="flex items-center justify-between text-slate-400">
            <CalendarCheck className="w-5 h-5 text-amber-600" />
            <span className="text-[10px] font-bold uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">Today</span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500">Attendance</span>
            <h3 className="text-2xl font-black text-slate-900">{todayAttendance}%</h3>
          </div>
        </Card>

      </div>

      {/* RECHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Monthly Fee Collection Bar Chart (7 Cols) */}
        <Card className="lg:col-span-7 space-y-4">
          <CardHeader>
            <div>
              <CardTitle>Monthly Fee Collection Trends (2026–27)</CardTitle>
              <CardDescription>Fee revenue collected per month in ₹ INR</CardDescription>
            </div>
          </CardHeader>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyFeeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip formatter={(val) => [`₹${val.toLocaleString("en-IN")}`, "Collection"]} />
                <Bar dataKey="collection" fill="#059669" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fee Paid vs Pending Pie Chart (5 Cols) */}
        <Card className="lg:col-span-5 space-y-4">
          <CardHeader>
            <div>
              <CardTitle>Fee Status Distribution</CardTitle>
              <CardDescription>Ratio of Total Collected vs Outstanding</CardDescription>
            </div>
          </CardHeader>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => [`₹${val.toLocaleString("en-IN")}`, "Amount"]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>

      {/* RECENT PAYMENTS & PENDING FEES TABLES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Fee Payments (7 cols) */}
        <Card className="lg:col-span-7 space-y-4">
          <CardHeader>
            <div>
              <CardTitle>Recent Fee Payments</CardTitle>
              <CardDescription>Latest transactions recorded in system</CardDescription>
            </div>
            <Link to="/erp/fees/payments">
              <Button size="sm" variant="outline">View All</Button>
            </Link>
          </CardHeader>

          <Table
            headers={[
              { label: "Receipt No" },
              { label: "Student" },
              { label: "Class" },
              { label: "Amount" },
              { label: "Action" }
            ]}
          >
            {payments.slice(0, 5).map((pay) => (
              <tr key={pay.receiptNo} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{pay.receiptNo}</td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-900">{pay.studentName}</td>
                <td className="px-4 py-3 text-xs text-slate-600">{pay.class}</td>
                <td className="px-4 py-3 text-xs font-bold text-emerald-700">₹{pay.amount.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedPaymentForReceipt(pay)}
                    className="p-1 rounded-lg text-emerald-600 hover:bg-emerald-50 text-xs font-semibold"
                  >
                    Receipt
                  </button>
                </td>
              </tr>
            ))}
          </Table>
        </Card>

        {/* Pending Fee Students (5 cols) */}
        <Card className="lg:col-span-5 space-y-4">
          <CardHeader>
            <div>
              <CardTitle>Pending Fee Reminders</CardTitle>
              <CardDescription>Students with outstanding balances</CardDescription>
            </div>
            <Link to="/erp/fees">
              <Button size="sm" variant="outline">Fee List</Button>
            </Link>
          </CardHeader>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {studentFees.filter(f => f.outstanding > 0).slice(0, 5).map((fee) => (
              <div key={fee.studentId} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <h5 className="font-bold text-slate-900">{fee.studentName}</h5>
                  <span className="text-slate-500">Class {fee.class} • Net: ₹{fee.netFee.toLocaleString("en-IN")}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-rose-600 block">Due: ₹{fee.outstanding.toLocaleString("en-IN")}</span>
                  <button
                    onClick={() => setSelectedStudentForPay(fee)}
                    className="text-[11px] font-bold text-emerald-600 hover:underline"
                  >
                    Collect Fee
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>

      {/* MODALS */}
      {selectedStudentForPay && (
        <PaymentModal
          isOpen={!!selectedStudentForPay}
          onClose={() => setSelectedStudentForPay(null)}
          studentFee={selectedStudentForPay}
          onSuccess={() => {
            setSelectedStudentForPay(null);
          }}
        />
      )}

      {selectedPaymentForReceipt && (
        <PrintReceiptModal
          isOpen={!!selectedPaymentForReceipt}
          onClose={() => setSelectedPaymentForReceipt(null)}
          payment={selectedPaymentForReceipt}
        />
      )}

    </div>
  );
};
