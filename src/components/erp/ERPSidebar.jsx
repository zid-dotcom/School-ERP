import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  Receipt,
  CreditCard,
  History,
  CalendarCheck,
  Award,
  Bell,
  FileBarChart,
  Settings,
  X,
  ChevronRight
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const ERPSidebar = ({ mobileOpen, setMobileOpen }) => {
  const { user } = useAuth();
  const location = useLocation();

  const role = user?.role || "Admin";

  const getNavItems = () => {
    switch (role) {
      case "Teacher":
        return [
          { name: "Teacher Portal", path: "/erp/dashboard", icon: LayoutDashboard },
          { name: "My Students", path: "/erp/students", icon: Users },
          { name: "Mark Attendance", path: "/erp/attendance", icon: CalendarCheck },
          { name: "Enter Exam Marks", path: "/erp/results", icon: Award },
          { name: "Notices & Updates", path: "/erp/notices", icon: Bell }
        ];

      case "Parent":
        return [
          { name: "Parent Portal", path: "/erp/dashboard", icon: LayoutDashboard },
          { name: "Fee Payment & Summary", path: "/erp/fees", icon: Receipt },
          { name: "Payment Receipts", path: "/erp/fees/payments", icon: History },
          { name: "Child Attendance", path: "/erp/attendance", icon: CalendarCheck },
          { name: "Report Card & Marks", path: "/erp/results", icon: Award },
          { name: "School Notices", path: "/erp/notices", icon: Bell }
        ];

      case "Student":
        return [
          { name: "Student Dashboard", path: "/erp/dashboard", icon: LayoutDashboard },
          { name: "My Attendance", path: "/erp/attendance", icon: CalendarCheck },
          { name: "Exam Marks & Grades", path: "/erp/results", icon: Award },
          { name: "Fee Status", path: "/erp/fees", icon: Receipt },
          { name: "Notices", path: "/erp/notices", icon: Bell }
        ];

      case "Admin":
      default:
        return [
          { name: "Dashboard", path: "/erp/dashboard", icon: LayoutDashboard },
          { name: "Student Management", path: "/erp/students", icon: Users },
          { name: "Teacher Management", path: "/erp/teachers", icon: UserCheck },
          { name: "Class Management", path: "/erp/classes", icon: Building2 },
          { name: "Fee Management", path: "/erp/fees", icon: Receipt },
          { name: "Fee Structures", path: "/erp/fees/structures", icon: CreditCard },
          { name: "Payment History", path: "/erp/fees/payments", icon: History },
          { name: "Attendance System", path: "/erp/attendance", icon: CalendarCheck },
          { name: "Exam Results", path: "/erp/results", icon: Award },
          { name: "Notices Management", path: "/erp/notices", icon: Bell },
          { name: "Reports & Analytics", path: "/erp/reports", icon: FileBarChart },
          { name: "ERP Settings", path: "/erp/settings", icon: Settings }
        ];
    }
  };

  const navItems = getNavItems();

  const isActive = (path) => {
    if (path === "/erp/dashboard" && location.pathname === "/erp/dashboard") return true;
    if (path !== "/erp/dashboard" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800 shrink-0">
          <Link to="/erp/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-slate-950 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight">GVPS ERP</span>
              <span className="block text-[10px] font-semibold text-emerald-400 uppercase tracking-widest">
                {role} Portal
              </span>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info Capsule */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"}
              alt={user?.name || "User"}
              className="w-9 h-9 rounded-full object-cover border border-emerald-500"
            />
            <div className="overflow-hidden text-xs">
              <p className="font-bold text-white truncate">{user?.name || "User"}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.title || role}</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                  active
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComp className={`w-4 h-4 ${active ? "text-white" : "text-slate-400"}`} />
                  <span>{item.name}</span>
                </div>
                {active && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Link */}
        <div className="p-4 border-t border-slate-800 shrink-0">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
          >
            <span>Public School Website</span>
          </Link>
        </div>
      </aside>
    </>
  );
};
