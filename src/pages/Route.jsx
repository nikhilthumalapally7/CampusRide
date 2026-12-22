
import { MapPin, Clock, BusFront, Navigation } from "lucide-react";

const stops = [
  { name: "Miyapur Metro Station", time: "7:45 AM" },
  { name: "JNTU Metro Station", time: "7:55 AM" },
  { name: "KPHB Colony", time: "8:05 AM" },
  { name: "Kukatpally", time: "8:15 AM" },
  { name: "Sreenidhi University", time: "8:45 AM" },
];

function Route() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <p className="text-blue-600 font-semibold mb-2">TRANSPORT DETAILS</p>
          <h1 className="text-3xl font-bold text-slate-900">My Bus Route</h1>
          <p className="text-slate-500 mt-2">
            View your assigned route and pickup timings.
          </p>
        </div>

        <div className="bg-blue-600 text-white rounded-2xl p-7 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-xl">
              <BusFront size={32} />
            </div>
            <div>
              <p className="text-blue-100">Assigned Route</p>
              <h2 className="text-2xl font-bold">Route 05</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-8">
            <div>
              <p className="text-blue-100 text-sm">Pickup Time</p>
              <p className="text-xl font-bold">7:45 AM</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Destination</p>
              <p className="text-xl font-bold">Sreenidhi University</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
          <h2 className="text-xl font-bold mb-7">Route Stops</h2>

          <div className="space-y-0">
            {stops.map((stop, index) => (
              <div key={stop.name} className="flex gap-5 min-h-24">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    index === stops.length - 1
                      ? "bg-green-100 text-green-600"
                      : "bg-blue-100 text-blue-600"
                  }`}>
                    <MapPin size={18} />
                  </div>
                  {index !== stops.length - 1 && (
                    <div className="w-0.5 flex-1 bg-blue-200" />
                  )}
                </div>

                <div className="flex-1 pb-7 flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {stop.name}
                    </p>
                    {index === 0 && (
                      <p className="text-xs text-blue-600 mt-1">Pickup Stop</p>
                    )}
                    {index === stops.length - 1 && (
                      <p className="text-xs text-green-600 mt-1">Destination</p>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-slate-500 flex items-center gap-2">
                    <Clock size={15} />
                    {stop.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5 flex gap-3">
          <Navigation className="text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800">
            Please reach your pickup stop at least 5 minutes before the scheduled time.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Route;
