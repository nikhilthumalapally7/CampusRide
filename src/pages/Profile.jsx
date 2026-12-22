
import { useState } from "react";
import { UserRound, Mail, Phone, GraduationCap, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("9876543210");
  const [studentId] = useState("CR2026001");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <p className="text-blue-600 font-semibold mb-2">ACCOUNT SETTINGS</p>
          <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
          <p className="text-slate-500 mt-2">
            View and manage your student information.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="bg-blue-600 p-8 text-white flex items-center gap-5">
            <div className="bg-white/20 p-5 rounded-full">
              <UserRound size={40} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{name || "Student"}</h2>
              <p className="text-blue-100">CampusRide Student</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="p-8 space-y-6">

            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <div className="relative">
                <UserRound className="absolute left-4 top-3.5 text-slate-400" size={20} />
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full border border-slate-300 rounded-lg pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-slate-400" size={20} />
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full border border-slate-200 bg-slate-50 rounded-lg pl-12 pr-4 py-3 text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-3.5 text-slate-400" size={20} />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSaved(false);
                  }}
                  className="w-full border border-slate-300 rounded-lg pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Student ID
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-4 top-3.5 text-slate-400" size={20} />
                <input
                  value={studentId}
                  disabled
                  className="w-full border border-slate-200 bg-slate-50 rounded-lg pl-12 pr-4 py-3 text-slate-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 flex items-center gap-2"
              >
                <Save size={18} />
                Save Changes
              </button>

              {saved && (
                <p className="text-green-600 font-medium">
                  Profile changes saved!
                </p>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
