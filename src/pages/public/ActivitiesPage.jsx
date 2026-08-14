import React from "react";
import { Card } from "../../components/common/Card";
import { Trophy, Music, Palette, Cpu, Globe, Heart, Shield } from "lucide-react";

export const ActivitiesPage = () => {
  const clubs = [
    { title: "Robotics & AI Innovation Club", category: "Technology", desc: "Building autonomous robots, IoT smart devices, and participating in national competitions.", icon: Cpu },
    { title: "Performing Arts & Drama Society", category: "Cultural", desc: "Classical dance, contemporary theater, music ensembles, and street play performances.", icon: Music },
    { title: "Visual Arts & Sculpture Studio", category: "Arts", desc: "Oil painting, pottery, digital graphics, and annual art exhibitions.", icon: Palette },
    { title: "Model United Nations (MUN)", category: "Leadership", desc: "Debating global diplomacy, international relations, and public speaking skills.", icon: Globe },
    { title: "Eco-Club & Climate Action", category: "Environment", desc: "Tree plantation drives, solar energy monitoring, and zero-waste campus initiatives.", icon: Heart },
    { title: "Sports Excellence Academy", category: "Athletics", desc: "Professional coaching in football, basketball, lawn tennis, swimming, and chess.", icon: Trophy }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Co-Curricular & Student Life
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Activities, Clubs & Sports
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            At Green Valley Public School, learning extends beyond textbooks. We offer over 20 student clubs, sports academies, and cultural societies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club, i) => {
            const IconComp = club.icon;
            return (
              <Card key={i} hover className="space-y-3 border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 uppercase">
                    {club.category}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">{club.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{club.desc}</p>
              </Card>
            );
          })}
        </div>

      </div>
    </div>
  );
};
