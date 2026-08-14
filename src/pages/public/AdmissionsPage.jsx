import React, { useState } from "react";
import { CheckCircle2, FileText, Calendar, HelpCircle, Send, Award } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { submitAdmissionForm } from "../../services/storageService";
import { useToast } from "../../context/ToastContext";

export const AdmissionsPage = () => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    studentName: "",
    dob: "",
    gender: "Male",
    parentName: "",
    phone: "",
    email: "",
    address: "",
    previousSchool: "",
    applyingClass: "Class 1"
  });

  const [submittedApp, setSubmittedApp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.studentName.trim()) errs.studentName = "Student name is required";
    if (!formData.dob) errs.dob = "Date of birth is required";
    if (!formData.parentName.trim()) errs.parentName = "Parent/Guardian name is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) errs.phone = "Enter a valid phone number";
    if (!formData.email.trim()) errs.email = "Email address is required";
    if (!formData.address.trim()) errs.address = "Address is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      try {
        const appRecord = submitAdmissionForm(formData);
        setSubmittedApp(appRecord);
        showToast(`Admission form submitted successfully! Application No: ${appRecord.appNo}`, "success");
        setFormData({
          studentName: "",
          dob: "",
          gender: "Male",
          parentName: "",
          phone: "",
          email: "",
          address: "",
          previousSchool: "",
          applyingClass: "Class 1"
        });
      } catch (err) {
        showToast("Failed to submit admission application. Try again.", "error");
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  const processSteps = [
    { num: "01", title: "Online Application", desc: "Fill and submit the online application form below." },
    { num: "02", title: "Document Verification", desc: "Upload or submit physical copies of birth certificate & marksheet." },
    { num: "03", title: "Interactive Session", desc: "Short informal interaction for primary or baseline assessment for Class 6+." },
    { num: "04", title: "Seat Offer & Fee", desc: "Receive admission confirmation offer & complete fee payment." }
  ];

  const requiredDocs = [
    "Birth Certificate issued by Municipal Corporation",
    "Previous Class Marksheet / Progress Card",
    "Transfer Certificate (TC) from previous school",
    "Passport size photographs of Student & Parents (4 copies each)",
    "Aadhaar Card copy of Student & Parents",
    "Medical fitness certificate certified by MBBS Doctor"
  ];

  const faqs = [
    { q: "What is the entry age for Class I?", a: "The child should have completed 6 years of age as of March 31st of the academic year." },
    { q: "Is school transport available for all routes?", a: "Yes, our GPS-enabled AC buses cover all major routes across New Delhi, Gurgaon, and Noida." },
    { q: "Does the school provide hostel facilities?", a: "No, Green Valley Public School is strictly a day-boarding co-educational school." },
    { q: "Are there any sports or sibling scholarships available?", a: "Yes, 15% tuition fee concession is offered for siblings, and sports scholarships are available for state/national champions." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Session 2026–27
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Admissions Information & Application
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Welcome to the Green Valley Public School admissions portal. Join our vibrant community of learners. Apply online today in 4 easy steps.
          </p>
        </div>

        {/* Admission Process Steps */}
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900">Simple 4-Step Admission Process</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <Card key={idx} className="relative overflow-hidden space-y-2 border border-slate-200">
                <div className="text-3xl font-extrabold text-emerald-600/30">{step.num}</div>
                <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ADMISSION FORM & DOCUMENTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" id="apply">
          
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <Card className="p-8 space-y-6 border border-slate-200 shadow-md">
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">
                  <FileText className="w-3.5 h-3.5" /> Online Registration Form
                </div>
                <h3 className="text-xl font-bold text-slate-900">Student Admission Application 2026–27</h3>
                <p className="text-xs text-slate-500 mt-1">Please fill in accurate details. Fields marked * are mandatory.</p>
              </div>

              {submittedApp ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Submission Confirmed!</span>
                    <h4 className="text-2xl font-black text-emerald-950 mt-1">{submittedApp.appNo}</h4>
                    <p className="text-xs text-emerald-700 mt-2 leading-relaxed">
                      Thank you for applying to Green Valley Public School for <strong>{submittedApp.studentName}</strong> (Applying for <strong>{submittedApp.applyingClass}</strong>).
                    </p>
                    <p className="text-xs text-slate-500 mt-2">
                      Our admissions desk will contact parent <strong>{submittedApp.parentName}</strong> at <strong>{submittedApp.phone}</strong> within 2 business days.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="bg-white text-slate-700 border-emerald-300 hover:bg-emerald-100/50"
                    onClick={() => setSubmittedApp(null)}
                  >
                    Submit Another Application
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Student Full Name"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      placeholder="e.g. Devansh Gupta"
                      required
                      error={errors.studentName}
                    />
                    <Input
                      label="Date of Birth"
                      name="dob"
                      type="date"
                      value={formData.dob}
                      onChange={handleInputChange}
                      required
                      error={errors.dob}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      label="Gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      options={[
                        { label: "Male", value: "Male" },
                        { label: "Female", value: "Female" },
                        { label: "Other", value: "Other" }
                      ]}
                    />
                    <Select
                      label="Applying Class"
                      name="applyingClass"
                      value={formData.applyingClass}
                      onChange={handleInputChange}
                      options={[
                        { label: "Class 1", value: "Class 1" },
                        { label: "Class 2", value: "Class 2" },
                        { label: "Class 3", value: "Class 3" },
                        { label: "Class 4", value: "Class 4" },
                        { label: "Class 5", value: "Class 5" },
                        { label: "Class 6", value: "Class 6" },
                        { label: "Class 7", value: "Class 7" },
                        { label: "Class 8", value: "Class 8" },
                        { label: "Class 9", value: "Class 9" },
                        { label: "Class 10", value: "Class 10" },
                        { label: "Class 11 (Science)", value: "Class 11 (Science)" },
                        { label: "Class 11 (Commerce)", value: "Class 11 (Commerce)" },
                        { label: "Class 11 (Humanities)", value: "Class 11 (Humanities)" }
                      ]}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Parent / Guardian Name"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      placeholder="e.g. Sanjay Gupta"
                      required
                      error={errors.parentName}
                    />
                    <Input
                      label="Contact Mobile Phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 99112 23344"
                      required
                      error={errors.phone}
                    />
                  </div>

                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. parent@example.com"
                    required
                    error={errors.email}
                  />

                  <Input
                    label="Previous School Attended (If Any)"
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleInputChange}
                    placeholder="e.g. St. Xavier's School, New Delhi"
                  />

                  <Input
                    label="Residential Address"
                    name="address"
                    type="textarea"
                    rows={2}
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter complete residential address..."
                    required
                    error={errors.address}
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full py-3.5 text-base font-bold shadow-md"
                      loading={loading}
                      icon={Send}
                    >
                      Submit Admission Application
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Required Docs & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="space-y-4 border border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h4 className="text-base font-bold text-slate-900">Required Documents</h4>
              </div>
              <ul className="space-y-2.5">
                {requiredDocs.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="space-y-4 border border-slate-200 bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <h4 className="text-base font-bold text-white">Important Admission Dates</h4>
              </div>
              <div className="space-y-3 text-xs text-slate-300 divide-y divide-slate-800">
                <div className="pt-2 flex justify-between">
                  <span>Application Forms Open:</span>
                  <span className="font-bold text-white">August 01, 2026</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span>Last Date for Submission:</span>
                  <span className="font-bold text-white">September 30, 2026</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span>First Admission Merit List:</span>
                  <span className="font-bold text-emerald-400">October 15, 2026</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span>Academic Session Begins:</span>
                  <span className="font-bold text-white">April 01, 2027</span>
                </div>
              </div>
            </Card>
          </div>

        </div>

        {/* FAQs */}
        <div className="space-y-6 pt-6">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-emerald-600" />
              <span>Frequently Asked Questions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <Card key={i} className="space-y-2 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900">{faq.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
