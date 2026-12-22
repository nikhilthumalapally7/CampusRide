
import { Bus, CreditCard, MapPin, Bell, Clock, ArrowRight } from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-blue-600 font-semibold mb-2">
            STUDENT DASHBOARD
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back, Student 👋
          </h1>
          <p className="text-slate-500 mt-2">
            Manage your bus pass, routes and college transport.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <Bus className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Bus Pass Status</p>
            <h2 className="text-xl font-bold text-green-600 mt-2">
              Active
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <MapPin className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Assigned Route</p>
            <h2 className="text-xl font-bold mt-2">
              Route 05
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <CreditCard className="text-blue-600 mb-4" size={30} />
            <p className="text-slate-500">Transport Fee</p>
            <h2 className="text-xl font-bold text-green-600 mt-2">
              Paid
            </h2>
          </div>

        </div>

        {/* Route Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-blue-600" />
              <h2 className="text-xl font-bold">My Bus Route</h2>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-slate-500 text-sm">Route</p>
                <p className="font-semibold">Route 05 - Hyderabad</p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">Pickup Stop</p>
                <p className="font-semibold">Miyapur Metro Station</p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">Pickup Time</p>
                <p className="font-semibold flex items-center gap-2">
                  <Clock size={18} className="text-blue-600" />
                  8:00 AM
                </p>
              </div>

              <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2">
                View Route <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="text-blue-600" />
              <h2 className="text-xl font-bold">Announcements</h2>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl mb-4">
              <p className="font-semibold text-blue-900">
                Bus Timing Update
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Route 05 pickup time is now 8:00 AM.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl">
              <p className="font-semibold text-slate-900">
                Pass Renewal Reminder
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Check your bus pass validity before the next semester.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
