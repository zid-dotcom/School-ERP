import React from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Users,
  UserCheck,
  CheckCircle,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Quote,
  GraduationCap,
  Microscope,
  Laptop,
  Library,
  Trophy,
  Bus,
  Tv,
  Utensils
} from "lucide-react";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { getNews, getEvents, getGallery } from "../../services/storageService";

export const HomePage = () => {
  const newsItems = getNews().slice(0, 3);
  const eventItems = getEvents().slice(0, 3);
  const galleryItems = getGallery().slice(0, 6);

  const stats = [
    { label: "Years of Excellence", value: "25+", icon: Award },
    { label: "Enrolled Students", value: "2,500+", icon: Users },
    { label: "Faculty Members", value: "150+", icon: UserCheck },
    { label: "Academic Success", value: "100%", icon: CheckCircle }
  ];

  const academicPrograms = [
    { title: "Primary School", grade: "Classes I – V", desc: "Foundational literacy, inquiry-based learning, creative expression, and core numeric mastery.", color: "bg-emerald-500/10 text-emerald-700" },
    { title: "Middle School", grade: "Classes VI – VIII", desc: "Interdisciplinary learning, experiential science labs, analytical thinking, and language fluency.", color: "bg-sky-500/10 text-sky-700" },
    { title: "Secondary School", grade: "Classes IX – X", desc: "Rigorous CBSE syllabus preparation, conceptual STEM focus, public speaking, and sports.", color: "bg-amber-500/10 text-amber-700" },
    { title: "Senior Secondary", grade: "Classes XI – XII", desc: "Specialized streams in Science, Commerce, and Humanities with competitive exam mentoring.", color: "bg-purple-500/10 text-purple-700" }
  ];

  const facilities = [
    { title: "Smart Classrooms", icon: Tv, desc: "Interactive touch panels & digital 3D learning modules." },
    { title: "Science Laboratories", icon: Microscope, desc: "State-of-the-art Physics, Chemistry, & Biology labs." },
    { title: "Computer & AI Lab", icon: Laptop, desc: "100+ high-speed systems with coding & robotics modules." },
    { title: "Central Library", icon: Library, desc: "25,000+ books, periodicals, and e-learning resources." },
    { title: "Sports Complex", icon: Trophy, desc: "Basketball courts, football field, swimming pool & track." },
    { title: "AC Transportation", icon: Bus, desc: "GPS-enabled fleet covering all major NCR routes." },
    { title: "Auditorium", icon: GraduationCap, desc: "800-seater acoustics auditorium for events & drama." },
    { title: "Hygienic Cafeteria", icon: Utensils, desc: "Nutritionist-approved organic snacks & meal plans." }
  ];

  const testimonials = [
    { quote: "Green Valley Public School has transformed my daughter's confidence and academic performance. The teachers are genuinely dedicated.", author: "Dr. Meenakshi Sundaram", role: "Parent of Class 8 Student" },
    { quote: "The robotics and STEM exposure here is world class. Winning national competitions gave me clarity for my engineering career.", author: "Anubhav Jain", role: "CBSE Topper & Alumnus" },
    { quote: "Disciplined atmosphere, excellent sports infrastructure, and zero tolerance for bullying make GVPS the best school in the NCR.", author: "Sanjay Gupta", role: "Parent of Class 6 Student" }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-15 mix-blend-overlay" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Admissions Open for Academic Session 2026–27</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Building Knowledge. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                Inspiring Futures.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Green Valley Public School provides a holistic education environment where academic excellence, moral integrity, modern innovation, and physical fitness converge to create tomorrow’s global leaders.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link to="/admissions">
                <Button size="lg" variant="primary" icon={ArrowRight}>
                  Apply for Admission
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  Explore Our School
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATISTICS */}
      <section className="-mt-10 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-md flex items-center gap-4 hover:border-emerald-500 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{item.value}</div>
                  <div className="text-xs font-semibold text-slate-500">{item.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT SCHOOL PREVIEW */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="/assets/campus_building.jpg"
                alt="Green Valley Campus"
                className="w-full h-[400px] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80";
                }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-600/10 rounded-full blur-2xl -z-0" />
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
              <span>About Green Valley</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Nurturing Minds, Building Character, Inspiring Global Citizens
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Established in 2001, Green Valley Public School is a premier CBSE-affiliated co-educational day school spread over 15 acres of lush green campus in Sector 62, New Delhi.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm">
              We focus on child-centric education that blends traditional Indian values with international standards of STEM learning, athletic development, and artistic expression.
            </p>
            <div className="pt-2">
              <Link to="/about">
                <Button variant="secondary" icon={ChevronRight}>
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL'S MESSAGE */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/80 rounded-3xl p-8 sm:p-12 border border-slate-700 flex flex-col md:flex-row gap-8 items-center">
            <div className="shrink-0 text-center">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                alt="Dr. Anil Kumar"
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-emerald-500 shadow-lg mx-auto"
              />
              <h4 className="text-lg font-bold text-white mt-3">Dr. Anil Kumar</h4>
              <p className="text-xs text-emerald-400 font-semibold">Principal & Academic Director</p>
              <p className="text-xs text-slate-400">Ph.D. in Education (IIT Delhi)</p>
            </div>
            <div className="space-y-4 flex-1">
              <Quote className="w-10 h-10 text-emerald-400 stroke-1 opacity-80" />
              <p className="text-slate-200 text-base italic leading-relaxed">
                "At Green Valley Public School, education is not merely the acquisition of textbook facts, but the awakening of curiosity, the cultivation of critical thinking, and the courage to act with empathy. We prepare our students not just for examinations, but for life itself."
              </p>
              <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">
                Principal's Desk — Green Valley Public School
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC PROGRAMS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
            Comprehensive Education
          </span>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mt-3">
            Academic Pathways Designed for Every Growth Stage
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {academicPrograms.map((prog, idx) => (
            <Card key={idx} hover className="flex flex-col justify-between">
              <div className="space-y-3">
                <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${prog.color}`}>
                  {prog.grade}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{prog.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{prog.desc}</p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                <Link to="/academics" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
                  <span>View Curriculum Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-20 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
              Infrastructure
            </span>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mt-3">
              World-Class Facilities for Holistic Development
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, idx) => {
              const IconComp = fac.icon;
              return (
                <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">{fac.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{fac.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link to="/facilities">
              <Button variant="outline">Explore All Campus Facilities</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS & UPCOMING EVENTS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Latest News (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Latest News</h3>
              <Link to="/news" className="text-xs font-semibold text-emerald-600 hover:underline">View All News</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {newsItems.map((item) => (
                <Card key={item.id} hover className="overflow-hidden p-0">
                  <img src={item.image} alt={item.title} className="w-full h-44 object-cover" />
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-emerald-600 font-semibold">{item.category}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">{item.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.summary}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Upcoming Events (1 Col) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Upcoming Events</h3>
              <Link to="/news" className="text-xs font-semibold text-emerald-600 hover:underline">Calendar</Link>
            </div>

            <div className="space-y-4">
              {eventItems.map((evt) => (
                <div key={evt.id} className="bg-white rounded-2xl p-4 border border-slate-200 flex items-start gap-4 hover:border-emerald-500 transition-colors">
                  <div className="bg-emerald-50 text-emerald-700 rounded-xl p-3 text-center shrink-0 border border-emerald-100">
                    <Calendar className="w-4 h-4 mx-auto mb-1 text-emerald-600" />
                    <span className="text-xs font-bold block">{evt.date.split("-")[2]}</span>
                    <span className="text-[10px] uppercase font-semibold block">{new Date(evt.date).toLocaleString('default', { month: 'short' })}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">{evt.category}</span>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">{evt.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1">{evt.time}</p>
                    <p className="text-[11px] text-slate-400">{evt.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Campus Life</span>
              <h2 className="text-3xl font-bold text-white tracking-tight mt-1">Photo Gallery</h2>
            </div>
            <Link to="/gallery">
              <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                View Full Gallery
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((img) => (
              <div key={img.id} className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-800">
                <img
                  src={img.image}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                  <span className="text-[10px] font-semibold text-emerald-400 uppercase">{img.category}</span>
                  <p className="text-xs font-bold text-white">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
            Words of Trust
          </span>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mt-3">
            What Parents & Alumni Say About Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <Card key={idx} className="flex flex-col justify-between bg-white border border-slate-200">
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-emerald-500 opacity-60" />
                <p className="text-xs text-slate-600 leading-relaxed italic">"{test.quote}"</p>
              </div>
              <div className="pt-4 border-t border-slate-100 mt-6">
                <h5 className="text-xs font-bold text-slate-900">{test.author}</h5>
                <p className="text-[11px] text-slate-400">{test.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ADMISSION CTA BANNER */}
      <section className="bg-gradient-to-r from-emerald-800 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">Session 2026–27</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Admissions Open from Class I to XI</h2>
            <p className="text-sm text-emerald-100 max-w-xl">
              Take the first step towards securing your child’s educational future with Green Valley Public School.
            </p>
          </div>
          <Link to="/admissions" className="shrink-0">
            <Button size="lg" className="bg-white text-emerald-800 hover:bg-slate-100 font-bold shadow-lg">
              Apply Now
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
};
