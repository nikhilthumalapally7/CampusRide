
import { Link } from "react-router-dom";
import { BusFront, ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";

function Home() {
  return (
    <main className="bg-slate-50">

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center min-h-[75vh]">

        {/* Left content */}
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Smart Campus Transportation
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mt-6 leading-tight">
            Your campus journey,
            <span className="text-blue-600"> simplified.</span>
          </h1>

          <p className="text-lg text-slate-600 mt-6 leading-relaxed">
            Manage bus passes, discover routes and stay updated.
            Everything you need for a smoother campus commute.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-blue-700 flex items-center gap-2"
            >
              Get Started <ArrowRight size={19} />
            </Link>

            <a
              href="#features"
              className="border border-slate-300 text-slate-700 px-7 py-3.5 rounded-xl font-semibold hover:bg-white"
            >
              Explore Features
            </a>
          </div>

          <div className="flex gap-7 mt-12 text-slate-500 text-sm">
            <span className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-blue-600" />
              Secure passes
            </span>
            <span className="flex items-center gap-2">
              <Clock size={19} className="text-blue-600" />
              Easy tracking
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative">
          <div className="bg-blue-600 rounded-[2rem] p-10 min-h-[380px] flex items-center justify-center shadow-xl shadow-blue-200">
            <div className="bg-white rounded-3xl p-10 w-full max-w-sm shadow-2xl">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-400 text-sm">CampusRide Pass</p>
                  <h2 className="text-2xl font-bold text-slate-900 mt-1">
                    Student Pass
                  </h2>
                </div>
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                  <BusFront size={30} />
                </div>
              </div>

              <div className="border-t border-dashed border-slate-300 my-7" />

              <div className="flex items-center gap-3">
                <MapPin className="text-blue-600" />
                <div>
                  <p className="text-xs text-slate-400">Route</p>
                  <p className="font-semibold text-slate-800">Campus Express</p>
                </div>
              </div>

              <div className="mt-7 bg-green-50 text-green-700 rounded-xl p-3 text-center font-semibold">
                ● Digital pass preview
              </div>
            </div>
          </div>
        </div>

      </section>

      <section id="features" className="py-20 text-center"><section id="features" className="py-24 px-6 bg-white">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-14">
      <p className="text-blue-600 font-semibold">OUR FEATURES</p>
      <h2 className="text-4xl font-bold text-slate-900 mt-3">
        Everything you need, in one place.
      </h2>
      <p className="text-slate-500 mt-4">
        Your complete campus transportation companion.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition">
        <div className="bg-blue-100 text-blue-600 p-4 rounded-xl w-fit">
          <BusFront size={30} />
        </div>
        <h3 className="text-xl font-bold mt-6">Digital Bus Pass</h3>
        <p className="text-slate-500 mt-3">
          Apply for your bus pass and access your digital pass whenever needed.
        </p>
      </div>

      <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition">
        <div className="bg-blue-100 text-blue-600 p-4 rounded-xl w-fit">
          <MapPin size={30} />
        </div>
        <h3 className="text-xl font-bold mt-6">Route Management</h3>
        <p className="text-slate-500 mt-3">
          Explore bus routes, stops and schedules with ease.
        </p>
      </div>

      <div className="p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition">
        <div className="bg-blue-100 text-blue-600 p-4 rounded-xl w-fit">
          <Clock size={30} />
        </div>
        <h3 className="text-xl font-bold mt-6">Live Announcements</h3>
        <p className="text-slate-500 mt-3">
          Stay informed about delays, route changes and transport updates.
        </p>
      </div>

    </div>
  </div>
</section>
      </section>

      <section id="about" className="py-20 bg-white text-center"><section id="about" className="py-24 px-6 bg-slate-50">
  <div className="max-w-7xl mx-auto">

    <div className="text-center max-w-3xl mx-auto">
      <p className="text-blue-600 font-semibold">ABOUT CAMPUSRIDE</p>

      <h2 className="text-4xl font-bold text-slate-900 mt-3">
        Making campus transportation smarter.
      </h2>

      <p className="text-slate-500 mt-6 leading-relaxed">
        CampusRide brings students and college transport offices together
        through one simple platform. From bus pass applications to route
        information and transport announcements, everything is easier
        to manage.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

      <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
        <h3 className="text-3xl font-bold text-blue-600">01</h3>
        <p className="font-semibold text-slate-800 mt-3">Easy Applications</p>
        <p className="text-slate-500 text-sm mt-2">
          Apply for transport passes online.
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
        <h3 className="text-3xl font-bold text-blue-600">02</h3>
        <p className="font-semibold text-slate-800 mt-3">Better Planning</p>
        <p className="text-slate-500 text-sm mt-2">
          Find routes and bus schedules easily.
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
        <h3 className="text-3xl font-bold text-blue-600">03</h3>
        <p className="font-semibold text-slate-800 mt-3">Stay Updated</p>
        <p className="text-slate-500 text-sm mt-2">
          Get important transport announcements.
        </p>
      </div>

    </div>
  </div>
</section>
      </section>

    </main>
  );
}

export default Home;
