import React from "react";
import { Award, Compass, Eye, Heart, Shield, Lightbulb, CheckCircle2 } from "lucide-react";
import { Card } from "../../components/common/Card";

export const AboutPage = () => {
  const coreValues = [
    { title: "Academic Rigor", desc: "Commitment to deep intellectual understanding and conceptual mastery in all disciplines.", icon: Award },
    { title: "Moral Integrity", desc: "Instilling truthfulness, ethical decision-making, and respect for all human beings.", icon: Shield },
    { title: "Compassion & Empathy", desc: "Fostering community service, inclusivity, and environmental stewardship.", icon: Heart },
    { title: "Innovation", desc: "Encouraging curiosity, scientific experimentation, and technological fluency.", icon: Lightbulb }
  ];

  const leadership = [
    { name: "Dr. Anil Kumar", title: "Principal & Director", exp: "Ph.D. Education (IIT Delhi)", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" },
    { name: "Priya Menon", title: "Headmistress (Senior Wing)", exp: "M.Sc. Mathematics, B.Ed.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" },
    { name: "Vikramaditya Das", title: "Dean of Academic Innovation", exp: "M.Tech Robotics (BITS Pilani)", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Legacy of Educational Excellence
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            About Green Valley Public School
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Founded in 2001, Green Valley Public School is a leading CBSE co-educational institution dedicated to creating holistic global leaders equipped with wisdom, innovation, and strong moral values.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-emerald-900 to-slate-900 text-white p-8 space-y-4 border-none">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To be a beacon of transformational education that empowers every student to realize their full potential, excel academically, lead with integrity, and contribute meaningfully to a sustainable global society.
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 space-y-4 border-none">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To provide a vibrant, technologically advanced learning ecosystem that combines academic rigor with character building, artistic exploration, physical vitality, and critical thinking skills.
            </p>
          </Card>
        </div>

        {/* History & Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">Our Journey</span>
            <h2 className="text-3xl font-bold text-slate-900">25 Years of Nurturing Futures</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Started with just 120 students and 10 faculty members in 2001, Green Valley Public School has grown into an educational powerhouse with over 2,500 students and 150 distinguished faculty members.
            </p>
            <div className="space-y-2 pt-2">
              {[
                "Affiliated with CBSE (Central Board of Secondary Education)",
                "100% board examination pass rate for 18 consecutive years",
                "Winner of National CBSE Green School & Cleanliness Award",
                "State-of-the-art 15-acre green campus with zero plastic policy"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200">
            <img
              src="/assets/campus_building.jpg"
              alt="School Campus"
              className="w-full h-80 object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80";
              }}
            />
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900">Our Core Pillars & Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <Card key={idx} className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{val.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{val.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">Leadership</span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">School Executive Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadership.map((person, idx) => (
              <Card key={idx} className="text-center space-y-4">
                <img
                  src={person.img}
                  alt={person.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-emerald-500 shadow-sm"
                />
                <div>
                  <h4 className="text-base font-bold text-slate-900">{person.name}</h4>
                  <p className="text-xs font-semibold text-emerald-600">{person.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{person.exp}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
