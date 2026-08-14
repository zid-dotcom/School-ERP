import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, LogIn, Lock, User, ShieldCheck, Key, ArrowLeft, Info } from "lucide-react";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Select } from "../../components/common/Select";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [role, setRole] = useState("Admin");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleDemoClick = (demoRole, demoUser, demoPass) => {
    setRole(demoRole);
    setUsername(demoUser);
    setPassword(demoPass);
    setErrorMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    setTimeout(() => {
      const res = login(username, password, role);
      setLoading(false);
      if (res.success) {
        showToast(`Welcome back, ${res.user.name}! Logged in as ${res.user.role}`, "success");
        navigate("/erp/dashboard");
      } else {
        setErrorMsg(res.message || "Invalid credentials");
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Graphic Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/30 via-slate-900 to-slate-950" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />

      {/* Return to Public Website */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700 backdrop-blur-md transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Return to School Website</span>
        </button>
      </div>

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* Logo & Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <GraduationCap className="w-9 h-9" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Green Valley ERP Portal</h2>
            <p className="text-xs text-slate-400 mt-1">School Management & Information System</p>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="mt-8 bg-slate-800/90 border border-slate-700/80 backdrop-blur-xl py-8 px-6 shadow-2xl rounded-3xl sm:px-10 space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-2">
              <Info className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <Select
              label="Select User Role"
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              options={[
                { label: "Admin / Management", value: "Admin" },
                { label: "Faculty / Teacher", value: "Teacher" },
                { label: "Parent / Guardian", value: "Parent" },
                { label: "Student", value: "Student" }
              ]}
              className="[&_label]:text-slate-300 [&_select]:bg-slate-900 [&_select]:border-slate-700 [&_select]:text-white"
            />

            <Input
              label="Username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              icon={User}
              required
              className="[&_label]:text-slate-300 [&_input]:bg-slate-900 [&_input]:border-slate-700 [&_input]:text-white"
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              icon={Lock}
              required
              className="[&_label]:text-slate-300 [&_input]:bg-slate-900 [&_input]:border-slate-700 [&_input]:text-white"
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                className="w-full py-3 text-sm font-bold shadow-lg"
                loading={loading}
                icon={LogIn}
              >
                Sign In to ERP Portal
              </Button>
            </div>
          </form>

          {/* DEMO CREDENTIALS BOX */}
          <div className="pt-4 border-t border-slate-700/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <Key className="w-3.5 h-3.5" />
              <span>Click Demo Accounts to Quick Login:</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handleDemoClick("Admin", "admin", "admin123")}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  role === "Admin" ? "bg-emerald-950/80 border-emerald-500 text-white" : "bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                <div className="font-bold text-white">Admin</div>
                <div className="text-slate-400">admin / admin123</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoClick("Teacher", "teacher", "teacher123")}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  role === "Teacher" ? "bg-emerald-950/80 border-emerald-500 text-white" : "bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                <div className="font-bold text-white">Teacher</div>
                <div className="text-slate-400">teacher / teacher123</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoClick("Parent", "parent", "parent123")}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  role === "Parent" ? "bg-emerald-950/80 border-emerald-500 text-white" : "bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                <div className="font-bold text-white">Parent</div>
                <div className="text-slate-400">parent / parent123</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoClick("Student", "student", "student123")}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  role === "Student" ? "bg-emerald-950/80 border-emerald-500 text-white" : "bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                <div className="font-bold text-white">Student</div>
                <div className="text-slate-400">student / student123</div>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
