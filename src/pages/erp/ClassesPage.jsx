import React, { useState } from "react";
import { Building2, Plus, Edit, Users, BookOpen } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { getClasses, saveClass } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const ClassesPage = () => {
  const { showToast } = useToast();
  const [classes, setClasses] = useState(getClasses());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);

  const [formData, setFormData] = useState({
    className: "Class 8",
    section: "A",
    classTeacher: "Priya Menon",
    studentCount: 42,
    roomNo: "Room 204",
    subjects: ["Mathematics", "Science", "English", "Social Studies", "Hindi", "Computer Science"]
  });

  const handleOpenAdd = () => {
    setEditingClass(null);
    setFormData({
      className: "Class 8",
      section: "B",
      classTeacher: "Sunita Sharma",
      studentCount: 40,
      roomNo: "Room 205",
      subjects: ["Mathematics", "Science", "English", "Social Studies", "Hindi"]
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c) => {
    setEditingClass(c);
    setFormData({ ...c });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const updated = saveClass(formData);
      setClasses(updated);
      showToast(editingClass ? "Class record updated!" : "New class section added!", "success");
      setIsModalOpen(false);
    } catch (err) {
      showToast("Error saving class configuration.", "error");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Class & Section Management</h1>
          <p className="text-xs text-slate-500 mt-1">Overview of academic classes, class teachers, room allocations, and student counts.</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleOpenAdd}>
          Add Class Section
        </Button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {classes.map((cls) => (
          <Card key={cls.id} hover className="space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                {cls.className} – Sec {cls.section}
              </span>
              <button onClick={() => handleOpenEdit(cls)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">{cls.className}-{cls.section}</h3>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">Class Teacher: {cls.classTeacher}</p>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Enrolled Students:</span>
                <span className="font-bold text-slate-900">{cls.studentCount} Students</span>
              </div>
              <div className="flex justify-between">
                <span>Room Number:</span>
                <span className="font-semibold text-slate-800">{cls.roomNo}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Subjects Taught:</span>
              <div className="flex flex-wrap gap-1">
                {(cls.subjects || []).slice(0, 4).map((sub, i) => (
                  <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingClass ? `Edit Class — ${editingClass.className}-${editingClass.section}` : "Add Class Section"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Class Name" name="className" value={formData.className} onChange={(e) => setFormData({ ...formData, className: e.target.value })} required />
            <Input label="Section" name="section" value={formData.section} onChange={(e) => setFormData({ ...formData, section: e.target.value })} required />
          </div>
          <Input label="Class Teacher" name="classTeacher" value={formData.classTeacher} onChange={(e) => setFormData({ ...formData, classTeacher: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Student Count" name="studentCount" type="number" value={formData.studentCount} onChange={(e) => setFormData({ ...formData, studentCount: Number(e.target.value) })} required />
            <Input label="Room Number" name="roomNo" value={formData.roomNo} onChange={(e) => setFormData({ ...formData, roomNo: e.target.value })} required />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Class</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
