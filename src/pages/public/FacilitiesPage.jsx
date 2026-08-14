import React from "react";
import { Card } from "../../components/common/Card";
import { Tv, Microscope, Laptop, Library, Trophy, Bus, GraduationCap, Utensils, Shield, Cpu } from "lucide-react";

export const FacilitiesPage = () => {
  const facilityList = [
    { title: "Smart Classrooms", icon: Tv, img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80", desc: "Every classroom is equipped with high-definition touch panels, ergonomic furniture, climate control, and digital learning modules." },
    { title: "Science Laboratories", icon: Microscope, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80", desc: "Fully equipped Physics, Chemistry, and Biology laboratories adhering strictly to national safety standards." },
    { title: "AI & Computer Center", icon: Laptop, img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80", desc: "100+ high-end workstations with high-speed internet, coding IDEs, 3D printers, and robotics development kits." },
    { title: "Central Library", icon: Library, img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80", desc: "Spacious digital library holding over 25,000 reference books, national journals, e-books, and quiet study pods." },
    { title: "Olympic Sports Complex", icon: Trophy, img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80", desc: "Features a 400m synthetic track, basketball courts, lawn tennis courts, heated swimming pool, and indoor badminton arena." },
    { title: "GPS Fleet Transportation", icon: Bus, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80", desc: "Fully air-conditioned bus fleet monitored by live GPS tracking, speed governors, CCTV cameras, and female attendants." },
    { title: "Acoustics Auditorium", icon: GraduationCap, img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80", desc: "An 800-seat multi-purpose auditorium for theatrical plays, musical performances, debates, and national seminars." },
    { title: "Hygienic Organic Cafeteria", icon: Utensils, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80", desc: "Serves fresh, nutritionist-guided organic meals and fresh fruit juices prepared under strict hygiene supervision." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            15-Acre World-Class Campus
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Infrastructure & Facilities
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our campus is designed to foster intellectual growth, athletic excellence, creative expression, and student safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilityList.map((fac, i) => {
            const IconComp = fac.icon;
            return (
              <Card key={i} hover className="p-0 overflow-hidden flex flex-col justify-between border border-slate-200">
                <div>
                  <img src={fac.img} alt={fac.title} className="w-full h-44 object-cover" />
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{fac.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed pt-1">{fac.desc}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </div>
  );
};
