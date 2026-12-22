
import { BusFront, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../context/AuthContext";

function BusPass() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-900">
          My Bus Pass
        </h1>
        <p className="text-slate-500 mt-2 mb-8">
          Your digital college transportation identity.
        </p>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden">

          <div className="bg-blue-600 text-white p-7 flex justify-between items-center">
            <div>
              <p className="text-blue-100 text-sm">SREENIDHI UNIVERSITY</p>
              <h2 className="text-2xl font-bold mt-1">STUDENT BUS PASS</h2>
            </div>
            <BusFront size={45} />
          </div>

          <div className="p-7 md:p-10 grid md:grid-cols-3 gap-8">

            <div className="md:col-span-2 space-y-6">
              <div>
                <p className="text-sm text-slate-500">Student Name</p>
                <h3 className="text-xl font-bold">
                  {user?.name || "Demo Student"}
                </h3>
              </div>

              <div>
                <p className="text-sm text-slate-500">Email Address</p>
                <p className="font-semibold">{user?.email || "student@example.com"}</p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-sm text-slate-500">Student ID</p>
                  <p className="font-semibold">CR2026001</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Route Number</p>
                  <p className="font-semibold">Route 05</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-500">Pickup Location</p>
                <p className="font-semibold flex items-center gap-2 mt-1">
                  <MapPin size={18} className="text-blue-600" />
                  Miyapur Metro Station
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Validity</p>
                <p className="font-semibold flex items-center gap-2 mt-1">
                  <CalendarDays size={18} className="text-blue-600" />
                  January 2027 – December 2027
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-6">
              <QRCodeSVG value="CAMPUSRIDE-CR2026001" size={150} />
              <p className="font-semibold mt-4">CR2026001</p>
              <div className="flex items-center gap-2 text-green-600 mt-3">
                <ShieldCheck size={18} />
                <span className="font-semibold">Active Pass</span>
              </div>
            </div>

          </div>

          <div className="bg-blue-50 border-t border-blue-100 p-5 text-center text-sm text-blue-800">
            This is a demo digital bus pass. QR verification will be connected to the backend later.
          </div>

        </div>
      </div>
    </div>
  );
}

export default BusPass;
