
import {
  Users,
  BusFront,
  CreditCard,
  FileCheck,
  PlusCircle,
  Bell,
  TrendingUp,
} from "lucide-react";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-blue-600 font-semibold mb-2">
            TRANSPORT MANAGEMENT
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Manage students, buses, routes and transport payments.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <Users className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Total Students</p>
            <h2 className="text-3xl font-bold mt-2">1,250</h2>
            <p className="text-sm text-green-600 mt-2">Registered students</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <BusFront className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Active Routes</p>
            <h2 className="text-3xl font-bold mt-2">24</h2>
            <p className="text-sm text-slate-500 mt-2">Currently configured</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <FileCheck className="text-green-600 mb-4" size={30} />
            <p className="text-slate-500">Active Bus Passes</p>
            <h2 className="text-3xl font-bold mt-2">980</h2>
            <p className="text-sm text-green-600 mt-2">Approved passes</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <CreditCard className="text-amber-500 mb-4" size={30} />
            <p className="text-slate-500">Pending Payments</p>
            <h2 className="text-3xl font-bold mt-2">45</h2>
            <p className="text-sm text-amber-600 mt-2">Need attention</p>
          </div>

        </div>

        {/* Management Actions */}
        <h2 className="text-xl font-bold mb-5">Quick Management</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <Users className="text-blue-600 mb-4" size={28} />
            <h3 className="font-bold text-lg">Student Management</h3>
            <p className="text-slate-500 text-sm mt-2">
              View student records and manage bus pass applications.
            </p>
            <button className="mt-5 text-blue-600 font-semibold flex items-center gap-2">
              Manage Students <TrendingUp size={17} />
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <BusFront className="text-blue-600 mb-4" size={28} />
            <h3 className="font-bold text-lg">Route Management</h3>
            <p className="text-slate-500 text-sm mt-2">
              Create routes, add stops and update bus timings.
            </p>
            <button className="mt-5 text-blue-600 font-semibold flex items-center gap-2">
              Manage Routes <PlusCircle size={17} />
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <Bell className="text-blue-600 mb-4" size={28} />
            <h3 className="font-bold text-lg">Announcements</h3>
            <p className="text-slate-500 text-sm mt-2">
              Publish transport updates and important notices.
            </p>
            <button className="mt-5 text-blue-600 font-semibold flex items-center gap-2">
              Create Announcement <PlusCircle size={17} />
            </button>
          </div>

        </div>

        <p className="text-sm text-slate-400 mt-8">
          Dashboard statistics are sample data for frontend development.
        </p>

      </div>
    </div>
  );
}

export default AdminDashboard;
