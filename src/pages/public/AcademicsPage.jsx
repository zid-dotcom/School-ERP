import React from "react";
import { BookOpen, CheckCircle2, Award, Brain, Target, UserCheck } from "lucide-react";
import { Card } from "../../components/common/Card";

export const AcademicsPage = () => {
  const academicWings = [
    {
      title: "Primary Education",
      grades: "Classes I – V",
      focus: "Foundational Literacy, Numeracy & Curiosity",
      subjects: ["English", "Hindi", "Mathematics", "Environmental Studies (EVS)", "Computer Basics", "Art & Craft", "Value Education"],
      desc: "Our primary program nurtures joyful learning through play, activity-based modules, phonics, storytelling, and hands-on math labs."
    },
    {
      title: "Middle School Education",
      grades: "Classes VI – VIII",
      focus: "Conceptual Understanding & Experiential STEM",
      subjects: ["English", "Hindi", "Sanskrit/French", "Mathematics", "Science (Physics, Chemistry, Biology)", "Social Science", "Robotics & Coding"],
      desc: "Middle school transitions students towards analytical thinking, inquiry-driven science projects, multi-lingual fluency, and coding basics."
    },
    {
      title: "Secondary Education",
      grades: "Classes IX – X",
      focus: "CBSE Syllabus Mastery & Board Exam Preparation",
      subjects: ["English Language & Lit.", "Hindi Course A", "Mathematics Standard/Basic", "Science", "Social Science", "Information Technology"],
      desc: "Comprehensive preparation aligned strictly with CBSE guidelines, regular mock evaluations, Olympiad training, and career counseling."
    },
    {
      title: "Senior Secondary Streams",
      grades: "Classes XI – XII",
      focus: "Specialized Career Streams & Competitive Edge",
      subjects: [
        "Science: Physics, Chemistry, Math/Biology, CS/IP, English",
        "Commerce: Accountancy, Economics, Business Studies, Applied Math, English",
        "Humanities: Psychology, Political Science, History, Economics, English"
      ],
      desc: "Advanced domain specialization coupled with entrance exam coaching for JEE, NEET, CUET, IPMAT, and CLAT."
    }
  ];

  const methodology = [
    { title: "Smart & Hybrid Learning", desc: "Interactive digital boards in every classroom paired with cloud-based study material.", icon: Brain },
    { title: "Hands-on Lab Experiments", desc: "Weekly practical sessions in dedicated Physics, Chemistry, Bio, and AI labs.", icon: Target },
    { title: "Continuous Evaluation", desc: "Formative assessments, unit quizzes, and term-end evaluations for holistic feedback.", icon: Award },
    { title: "Individual Mentorship", desc: "1:15 teacher-student ratio ensuring personalized guidance and remedial support.", icon: UserCheck }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            CBSE Curriculum Framework
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Academic Programs & Curriculum
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Green Valley Public School follows the National Education Policy (NEP 2020) and CBSE guidelines, fostering academic excellence, analytical reasoning, and life skills.
          </p>
        </div>

        {/* Wings Cards */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicWings.map((wing, idx) => (
              <Card key={idx} className="space-y-4 border border-slate-200 hover:border-emerald-500 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                    {wing.grades}
                  </span>
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{wing.title}</h3>
                <p className="text-xs font-semibold text-slate-500">{wing.focus}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{wing.desc}</p>
                
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block">Key Subjects Covered:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {wing.subjects.map((sub, sIdx) => (
                      <span key={sIdx} className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Teaching Methodology */}
        <div className="space-y-8 bg-slate-900 text-white rounded-3xl p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Pedagogy</span>
            <h2 className="text-3xl font-bold text-white">Our Teaching Methodology</h2>
            <p className="text-xs text-slate-300">Blending traditional values with futuristic technology</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodology.map((m, idx) => {
              const IconComp = m.icon;
              return (
                <div key={idx} className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">{m.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Examination System */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-slate-900">Examination & Assessment System</h3>
            <p className="text-xs text-slate-500 mt-1">
              GVPS follows the CBSE Continuous and Comprehensive Evaluation (CCE) scheme.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <h5 className="text-sm font-bold text-slate-900 mb-1">Periodic Assessments (PA)</h5>
              <p className="text-xs text-slate-600">3 unit assessments per academic term testing short conceptual modules.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <h5 className="text-sm font-bold text-slate-900 mb-1">Term-End Examinations</h5>
              <p className="text-xs text-slate-600">Mid-Term (September) and Annual (March) cumulative evaluations.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <h5 className="text-sm font-bold text-slate-900 mb-1">Co-Scholastic & Internal</h5>
              <p className="text-xs text-slate-600">Grading on discipline, art, sports, work education, and social conduct.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
