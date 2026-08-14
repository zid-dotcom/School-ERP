import React, { useState } from "react";
import { Bell, Plus, Trash2, Tag, Calendar } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Badge } from "../../components/common/Badge";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { getNotices, addNotice, deleteNotice } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const NoticesPage = () => {
  const { showToast } = useToast();
  const [notices, setNotices] = useState(getNotices());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    audience: "All",
    priority: "High"
  });

  const handleCreate = (e) => {
    e.preventDefault();
    try {
      const updated = addNotice(formData);
      setNotices(updated);
      showToast("School notice published successfully!", "success");
      setIsModalOpen(false);
      setFormData({ title: "", description: "", audience: "All", priority: "High" });
    } catch (err) {
      showToast("Error creating notice", "error");
    }
  };

  const handleDelete = (id) => {
    try {
      const updated = deleteNotice(id);
      setNotices(updated);
      showToast("Notice deleted.", "info");
    } catch (err) {
      showToast("Error deleting notice", "error");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Notices & Circulars</h1>
          <p className="text-xs text-slate-500 mt-1">Broadcast announcements to parents, students, and teaching faculty.</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsModalOpen(true)}>
          Create New Notice
        </Button>
      </div>

      {/* Notice Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notices.map((n) => (
          <Card key={n.id} className="space-y-3 border border-slate-200 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant={n.priority === "High" ? "danger" : "info"}>{n.priority} Priority</Badge>
                  <Badge variant="default">Audience: {n.audience}</Badge>
                </div>
                <button onClick={() => handleDelete(n.id)} className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-base font-bold text-slate-900">{n.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{n.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Published on {n.date}</span>
              </div>
              <span className="font-mono text-[11px]">{n.id}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* CREATE NOTICE MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Broadcast New School Notice">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Notice Title" name="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
          <Input label="Notice Description" name="description" type="textarea" rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Target Audience"
              name="audience"
              value={formData.audience}
              onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
              options={[
                { label: "All (Everyone)", value: "All" },
                { label: "Parents", value: "Parents" },
                { label: "Students", value: "Students" },
                { label: "Teachers", value: "Teachers" }
              ]}
            />
            <Select
              label="Priority Level"
              name="priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              options={[
                { label: "High Priority", value: "High" },
                { label: "Medium Priority", value: "Medium" },
                { label: "Low Priority", value: "Low" }
              ]}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Publish Notice</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
