import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { saveContactMessage } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const ContactPage = () => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      saveContactMessage(formData);
      showToast("Thank you! Your message has been sent successfully.", "success");
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact Green Valley Public School
          </h1>
          <p className="text-slate-600 text-sm">
            Have questions regarding admissions, academics, or school visits? We are here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details & Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="space-y-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">School Information</h3>
              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Campus Address</h5>
                    <p>124 Knowledge Corridor, Sector 62, New Delhi - 110001, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Phone Numbers</h5>
                    <p>Front Office: +91 (011) 2894-5000</p>
                    <p>Admissions Desk: +91 98765 00001</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Email Address</h5>
                    <p>General Enquiries: info@gvps.edu.in</p>
                    <p>Principal's Office: principal@gvps.edu.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">School Office Hours</h5>
                    <p>Monday to Saturday: 08:00 AM – 03:30 PM</p>
                    <p className="text-slate-400">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Map Placeholder */}
            <Card className="p-0 overflow-hidden border border-slate-200">
              <div className="h-60 bg-slate-200 flex flex-col items-center justify-center text-slate-500 gap-2 p-6 text-center">
                <MapPin className="w-8 h-8 text-emerald-600 animate-bounce" />
                <h4 className="text-sm font-bold text-slate-800">Green Valley Public School Location Map</h4>
                <p className="text-xs text-slate-500 max-w-xs">Interactive Google Maps view of Sector 62 Campus, New Delhi.</p>
              </div>
            </Card>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <Card className="p-8 space-y-6 border border-slate-200 shadow-md">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">Send Us a Message</h3>
                <p className="text-xs text-slate-500 mt-1">Fill in the form below and our team will respond within 24 hours.</p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-emerald-900">Message Received!</h4>
                  <p className="text-xs text-emerald-700 max-w-sm mx-auto">
                    Thank you for reaching out to Green Valley Public School. We will get back to you shortly.
                  </p>
                  <Button variant="outline" className="mt-4 bg-white" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Anish Sharma"
                      required
                    />
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. anish@example.com"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                    />
                    <Input
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Admission Inquiry for Class 8"
                    />
                  </div>

                  <Input
                    label="Message"
                    name="message"
                    type="textarea"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message or question here..."
                    required
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full py-3.5 font-bold shadow-md"
                    loading={loading}
                    icon={Send}
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
};
