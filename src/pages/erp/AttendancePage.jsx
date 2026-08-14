import React, { useState } from "react";
import { CalendarCheck, Save, CheckCircle, XCircle, Clock } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Select } from "../../components/common/Select";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { getStudents, getAttendance, saveAttendanceRecord } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const AttendancePage = () => {
  const { showToast } = useToast();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedClass, setSelectedClass] = useState("8");
  const [selectedSection, setSelectedSection] = useState("A");

  const students = getStudents().filter(
    (s) => s.class === selectedClass && s.section === selectedSection
  );

  const existingAttendance = getAttendance();
  const dateClassRecords = (existingAttendance[selectedDate] && existingAttendance[selectedDate][`${selectedClass}-${selectedSection}`]) || {};

  const [records, setRecords] = useState(dateClassRecords);

  const handleMark = (studentId, status) => {
    setRecords((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = () => {
    try {
      saveAttendanceRecord(selectedDate, `${selectedClass}-${selectedSection}`, records);
      showToast(`Attendance saved for Class ${selectedClass}-${selectedSection} on ${selectedDate}!`, "success");
    } catch (err) {
      showToast("Error saving attendance", "error");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Daily Student Attendance</h1>
          <p className="text-xs text-slate-500 mt-1">Mark and record daily student attendance by class and date.</p>
        </div>
        <Button variant="primary" icon={Save} onClick={handleSaveAttendance}>
          Save Attendance Record
        </Button>
      </div>

      {/* Selector Bar */}
      <Card className="p-4 border border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Select Attendance Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
            />
          </div>

          <Select
            label="Class"
            name="selectedClass"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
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

          <Select
            label="Section"
            name="selectedSection"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            options={[
              { label: "Section A", value: "A" },
              { label: "Section B", value: "B" }
            ]}
          />
        </div>
      </Card>

      {/* Attendance Table */}
      <Table
        headers={[
          { label: "Roll ID" },
          { label: "Student Name" },
          { label: "Current Status" },
          { label: "Mark Attendance Actions", className: "text-right" }
        ]}
      >
        {students.map((st) => {
          const currentStatus = records[st.id] || "Present";
          return (
            <tr key={st.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{st.id}</td>
              <td className="px-4 py-3 text-xs font-bold text-slate-900">{st.name}</td>
              <td className="px-4 py-3 text-xs">
                <Badge
                  variant={
                    currentStatus === "Present"
                      ? "success"
                      : currentStatus === "Absent"
                      ? "danger"
                      : "warning"
                  }
                >
                  {currentStatus}
                </Badge>
              </td>
              <td className="px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleMark(st.id, "Present")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentStatus === "Present"
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    Present
                  </button>
                  <button
                    onClick={() => handleMark(st.id, "Absent")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentStatus === "Absent"
                        ? "bg-rose-600 text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-700"
                    }`}
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => handleMark(st.id, "Late")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentStatus === "Late"
                        ? "bg-amber-600 text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-700"
                    }`}
                  >
                    Late
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </Table>

    </div>
  );
};
