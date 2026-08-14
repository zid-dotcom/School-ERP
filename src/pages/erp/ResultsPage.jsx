import React, { useState } from "react";
import { Award, Plus, Save } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { getMarks, getStudents, saveStudentMark } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const ResultsPage = () => {
  const { showToast } = useToast();
  const [marksList, setMarksList] = useState(getMarks());
  const students = getStudents();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    studentId: "GV001",
    exam: "Mid-Term Exam 2026",
    subject: "Mathematics",
    maxMarks: 100,
    obtainedMarks: 90
  });

  const handleSave = (e) => {
    e.preventDefault();
    const st = students.find((s) => s.id === formData.studentId);
    if (!st) return;

    try {
      const updated = saveStudentMark({
        ...formData,
        studentName: st.name,
        class: `${st.class}-${st.section}`
      });
      setMarksList(updated);
      showToast(`Marks saved for ${st.name}!`, "success");
      setIsModalOpen(false);
    } catch (err) {
      showToast("Failed to save exam marks", "error");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Exam Marks & Report Cards</h1>
          <p className="text-xs text-slate-500 mt-1">Record exam performance, subject grades, and percentage calculations.</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsModalOpen(true)}>
          Enter Student Marks
        </Button>
      </div>

      {/* Table */}
      <Table
        headers={[
          { label: "Student ID" },
          { label: "Student Name" },
          { label: "Class" },
          { label: "Exam Name" },
          { label: "Subject" },
          { label: "Marks Obtained" },
          { label: "Percentage" },
          { label: "Grade" }
        ]}
      >
        {marksList.map((m, idx) => (
          <tr key={idx} className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{m.studentId}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{m.studentName}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{m.class}</td>
            <td className="px-4 py-3 text-xs text-slate-700 font-medium">{m.exam}</td>
            <td className="px-4 py-3 text-xs text-emerald-700 font-semibold">{m.subject}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{m.obtainedMarks} / {m.maxMarks}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-800">{m.percentage}%</td>
            <td className="px-4 py-3 text-xs"><Badge variant="primary">{m.grade}</Badge></td>
          </tr>
        ))}
      </Table>

      {/* MARKS ENTRY MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Enter Student Exam Marks">
        <form onSubmit={handleSave} className="space-y-4">
          <Select
            label="Select Student"
            name="studentId"
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            options={students.map((s) => ({ label: `${s.name} (${s.id} - Class ${s.class}${s.section})`, value: s.id }))}
          />

          <Select
            label="Exam Name"
            name="exam"
            value={formData.exam}
            onChange={(e) => setFormData({ ...formData, exam: e.target.value })}
            options={[
              { label: "Mid-Term Exam 2026", value: "Mid-Term Exam 2026" },
              { label: "Periodic Test 1", value: "Periodic Test 1" },
              { label: "Periodic Test 2", value: "Periodic Test 2" },
              { label: "Annual Board Mock 2026", value: "Annual Board Mock 2026" }
            ]}
          />

          <Select
            label="Subject"
            name="subject"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            options={[
              { label: "Mathematics", value: "Mathematics" },
              { label: "Science", value: "Science" },
              { label: "English", value: "English" },
              { label: "Social Studies", value: "Social Studies" },
              { label: "Computer Science", value: "Computer Science" },
              { label: "Physics", value: "Physics" },
              { label: "Chemistry", value: "Chemistry" }
            ]}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Maximum Marks"
              name="maxMarks"
              type="number"
              value={formData.maxMarks}
              onChange={(e) => setFormData({ ...formData, maxMarks: Number(e.target.value) })}
              required
            />
            <Input
              label="Marks Obtained"
              name="obtainedMarks"
              type="number"
              value={formData.obtainedMarks}
              onChange={(e) => setFormData({ ...formData, obtainedMarks: Number(e.target.value) })}
              required
            />
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs font-semibold text-emerald-800 flex justify-between">
            <span>Auto Percentage: {Math.round((formData.obtainedMarks / (formData.maxMarks || 100)) * 100)}%</span>
            <span>Grade: {Math.round((formData.obtainedMarks / (formData.maxMarks || 100)) * 100) >= 90 ? "A1" : "A2"}</span>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Mark Record</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
