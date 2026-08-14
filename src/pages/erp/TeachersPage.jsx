import React, { useState } from "react";
import { Search, UserPlus, Edit, Trash2, Mail, Phone, BookOpen, Award } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { ConfirmDialog } from "../../components/common/ConfirmDialog";
import { getTeachers, saveTeacher, deleteTeacher } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const TeachersPage = () => {
  const { showToast } = useToast();

  const [teachers, setTeachers] = useState(getTeachers());
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Mathematics",
    department: "Science & Math",
    experience: "5 Years",
    joiningDate: new Date().toISOString().split("T")[0],
    status: "Active"
  });

  const handleOpenAdd = () => {
    setEditingTeacher(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "Mathematics",
      department: "Science & Math",
      experience: "5 Years",
      joiningDate: new Date().toISOString().split("T")[0],
      status: "Active"
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTeacher(t);
    setFormData({ ...t });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const updated = saveTeacher(formData);
      setTeachers(updated);
      showToast(editingTeacher ? "Teacher record updated!" : "New faculty added!", "success");
      setIsModalOpen(false);
    } catch (err) {
      showToast("Error saving faculty record.", "error");
    }
  };

  const handleDelete = () => {
    if (!deletingId) return;
    try {
      const updated = deleteTeacher(deletingId);
      setTeachers(updated);
      showToast("Faculty record deleted.", "info");
      setDeletingId(null);
    } catch (err) {
      showToast("Error deleting faculty record.", "error");
    }
  };

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Faculty & Teacher Management</h1>
          <p className="text-xs text-slate-500 mt-1">Directory of teaching staff, department heads, and instructors.</p>
        </div>
        <Button variant="primary" icon={UserPlus} onClick={handleOpenAdd}>
          Add New Faculty
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-4 border border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by teacher name, subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 outline-none focus:border-emerald-500"
          />
        </div>
      </Card>

      {/* Table */}
      <Table
        headers={[
          { label: "Teacher ID" },
          { label: "Faculty Name" },
          { label: "Primary Subject" },
          { label: "Department" },
          { label: "Experience" },
          { label: "Contact Phone" },
          { label: "Status" },
          { label: "Actions", className: "text-right" }
        ]}
      >
        {filtered.map((t) => (
          <tr key={t.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{t.id}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{t.name}</td>
            <td className="px-4 py-3 text-xs font-semibold text-emerald-700">{t.subject}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{t.department}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{t.experience}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{t.phone}</td>
            <td className="px-4 py-3 text-xs"><Badge variant="success">{t.status}</Badge></td>
            <td className="px-4 py-3 text-right">
              <div className="flex items-center justify-end gap-1">
                <button onClick={() => handleOpenEdit(t)} className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-sky-50">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => setDeletingId(t.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {/* MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingTeacher ? `Edit Faculty — ${editingTeacher.id}` : "Add New Faculty"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Faculty Name" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
            <Input label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Primary Subject" name="subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required />
            <Input label="Department" name="department" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Experience" name="experience" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} required />
            <Input label="Joining Date" name="joiningDate" type="date" value={formData.joiningDate} onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })} required />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Faculty Record</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deletingId} onClose={() => setDeletingId(null)} onConfirm={handleDelete} title="Delete Faculty Record" message="Are you sure you want to delete this faculty member?" />

    </div>
  );
};
