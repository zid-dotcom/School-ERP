import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Edit, Trash2, Eye, UserPlus, Filter } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { ConfirmDialog } from "../../components/common/ConfirmDialog";
import { Pagination } from "../../components/common/Pagination";
import { getStudents, saveStudent, deleteStudent } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const StudentsPage = () => {
  const { showToast } = useToast();

  const [students, setStudents] = useState(getStudents());
  const [searchTerm, setSearchTerm] = useState("");
  const [classFilter, setClassFilter] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "Male",
    class: "8",
    section: "A",
    parentName: "",
    phone: "",
    email: "",
    address: "",
    admissionDate: new Date().toISOString().split("T")[0],
    transport: "No",
    busRoute: "N/A"
  });

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setFormData({
      name: "",
      dob: "2012-05-15",
      gender: "Male",
      class: "8",
      section: "A",
      parentName: "",
      phone: "",
      email: "",
      address: "",
      admissionDate: new Date().toISOString().split("T")[0],
      transport: "No",
      busRoute: "N/A"
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setFormData({ ...student });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    try {
      const updatedList = saveStudent(formData);
      setStudents(updatedList);
      if (editingStudent) {
        showToast(`Student ${formData.name} updated successfully!`, "success");
      } else {
        showToast(`New student ${formData.name} added successfully!`, "success");
      }
      setIsModalOpen(false);
    } catch (err) {
      showToast("Error saving student profile.", "error");
    }
  };

  const handleDeleteConfirm = () => {
    if (!deletingId) return;
    try {
      const updatedList = deleteStudent(deletingId);
      setStudents(updatedList);
      showToast("Student deleted successfully.", "info");
      setDeletingId(null);
    } catch (err) {
      showToast("Error deleting student.", "error");
    }
  };

  // Filtering
  const filteredStudents = students.filter((s) => {
    const matchesClass = classFilter === "All" || s.class === classFilter;
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.parentName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesSearch;
  });

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const displayedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Student Management</h1>
          <p className="text-xs text-slate-500 mt-1">Directory of enrolled students across all academic classes.</p>
        </div>
        <Button variant="primary" icon={UserPlus} onClick={handleOpenAddModal}>
          Add New Student
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4 border border-slate-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name, ID, parent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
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
              className="w-full sm:w-44"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Table
        headers={[
          { label: "Student ID" },
          { label: "Student Name" },
          { label: "Class & Sec" },
          { label: "Parent Name" },
          { label: "Contact Phone" },
          { label: "Transport" },
          { label: "Status" },
          { label: "Actions", className: "text-right" }
        ]}
      >
        {displayedStudents.map((st) => (
          <tr key={st.id} className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 font-mono font-bold text-xs text-slate-800">{st.id}</td>
            <td className="px-4 py-3 text-xs font-bold text-slate-900">{st.name}</td>
            <td className="px-4 py-3 text-xs font-semibold text-slate-700">Class {st.class}-{st.section}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{st.parentName}</td>
            <td className="px-4 py-3 text-xs text-slate-600">{st.phone}</td>
            <td className="px-4 py-3 text-xs">
              <Badge variant={st.transport === "Yes" ? "info" : "default"}>{st.transport}</Badge>
            </td>
            <td className="px-4 py-3 text-xs">
              <Badge variant="success">{st.status || "Active"}</Badge>
            </td>
            <td className="px-4 py-3 text-right">
              <div className="flex items-center justify-end gap-1">
                <Link to={`/erp/students/${st.id}`}>
                  <button className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </Link>
                <button
                  onClick={() => handleOpenEditModal(st)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeletingId(st.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredStudents.length}
        itemsPerPage={itemsPerPage}
      />

      {/* ADD / EDIT STUDENT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingStudent ? `Edit Student — ${editingStudent.id}` : "Add New Student"}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Student Name"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Date of Birth"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Select
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              options={[
                { label: "Male", value: "Male" },
                { label: "Female", value: "Female" }
              ]}
            />
            <Select
              label="Class"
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
            <Select
              label="Section"
              name="section"
              value={formData.section}
              onChange={(e) => setFormData({ ...formData, section: e.target.value })}
              options={[
                { label: "Section A", value: "A" },
                { label: "Section B", value: "B" }
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Parent / Guardian Name"
              name="parentName"
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />

          <Input
            label="Address"
            name="address"
            type="textarea"
            rows={2}
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="School Transport"
              name="transport"
              value={formData.transport}
              onChange={(e) => setFormData({ ...formData, transport: e.target.value })}
              options={[
                { label: "No", value: "No" },
                { label: "Yes", value: "Yes" }
              ]}
            />
            {formData.transport === "Yes" && (
              <Input
                label="Bus Route"
                name="busRoute"
                value={formData.busRoute}
                onChange={(e) => setFormData({ ...formData, busRoute: e.target.value })}
                placeholder="e.g. Route 4 (Green Park)"
              />
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingStudent ? "Save Changes" : "Create Student Record"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Student Record"
        message="Are you sure you want to delete this student? This action cannot be undone."
      />

    </div>
  );
};
