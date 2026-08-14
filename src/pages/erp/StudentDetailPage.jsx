import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, Bus, CreditCard, Award, ShieldCheck } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { getStudents, getStudentFeeById, getMarks } from "../../services/storageService";

export const StudentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = getStudents().find((s) => s.id === id);
  const studentFee = getStudentFeeById(id);
  const studentMarks = getMarks().filter((m) => m.studentId === id);

  if (!student) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Student Record Not Found</h2>
        <Button variant="outline" onClick={() => navigate("/erp/students")}>Back to Students List</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/erp/students")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Students Directory</span>
        </button>

        <Link to={`/erp/fees/student/${student.id}`}>
          <Button variant="primary" icon={CreditCard}>
            View Fee Profile & Pay
          </Button>
        </Link>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-slate-950 flex items-center justify-center font-bold text-2xl">
            {student.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-400">{student.id}</span>
              <Badge variant="success">{student.status || "Active"}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-white mt-1">{student.name}</h1>
            <p className="text-xs text-slate-300">
              Class: <strong>{student.class}-{student.section}</strong> | Gender: {student.gender} | DoB: {student.dob}
            </p>
          </div>
        </div>

        {studentFee && (
          <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 text-right space-y-1 text-xs">
            <span className="text-slate-400 block">Fee Outstanding</span>
            <span className="text-xl font-bold text-rose-400 block">₹{studentFee.outstanding.toLocaleString("en-IN")}</span>
            <span className="text-[10px] text-slate-400">Total Net: ₹{studentFee.netFee.toLocaleString("en-IN")}</span>
          </div>
        )}
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Parent & Personal Info */}
        <Card className="space-y-4 border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Personal & Family Details</h3>
          <div className="space-y-3 text-xs text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Parent/Guardian Name:</span>
              <span className="font-bold text-slate-900">{student.parentName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Contact Phone:</span>
              <span className="font-semibold">{student.phone}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Email Address:</span>
              <span className="font-semibold">{student.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Admission Date:</span>
              <span>{student.admissionDate}</span>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <span className="text-slate-400 block mb-1">Residential Address:</span>
              <p className="font-medium">{student.address}</p>
            </div>
          </div>
        </Card>

        {/* Transport & Auxiliary Info */}
        <Card className="space-y-4 border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Transport & School Facilities</h3>
          <div className="space-y-3 text-xs text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Availing Bus Transport:</span>
              <Badge variant={student.transport === "Yes" ? "info" : "default"}>{student.transport}</Badge>
            </div>
            {student.transport === "Yes" && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Assigned Bus Route:</span>
                <span className="font-bold text-slate-900">{student.busRoute}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Attendance Percentage:</span>
              <span className="font-bold text-emerald-700 text-sm">94.5%</span>
            </div>
          </div>
        </Card>

      </div>

      {/* Academic Marks History */}
      <Card className="space-y-4 border border-slate-200">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Academic Performance & Marks</h3>
        {studentMarks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {studentMarks.map((m, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900">{m.subject}</span>
                  <Badge variant="primary">{m.grade}</Badge>
                </div>
                <p className="text-slate-500 text-[11px]">{m.exam}</p>
                <div className="flex justify-between font-semibold pt-1 border-t border-slate-200">
                  <span>Marks: {m.obtainedMarks}/{m.maxMarks}</span>
                  <span className="text-emerald-700">{m.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400">No examination marks uploaded yet for this student.</p>
        )}
      </Card>

    </div>
  );
};
