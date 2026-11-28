
import { loginAction } from "@/app/actions/auth";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">
            HealthCare
          </h1>
          <p className="text-xs text-slate-500">
            Appointment Management System
          </p>
        </div>

        <div className="flex items-center gap-3">
          <form action={loginAction}>
            <button
              type="submit"
              className="rounded-lg border border-blue-700 px-5 py-2.5 font-semibold text-blue-700 hover:bg-blue-50"
            >
              Login
            </button>
          </form>

          <form action={loginAction}>
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
            >
              Get Started
            </button>
          </form>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-50 px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-4 font-semibold uppercase tracking-widest text-blue-700">
              Your Health, Our Priority
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Healthcare Made
              <span className="text-blue-700"> Easier.</span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Take control of your healthcare journey. Find doctors,
              explore departments and book appointments conveniently
              through our healthcare appointment platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <form action={loginAction}>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-8 py-3.5 font-semibold text-white shadow-md hover:bg-blue-800"
                >
                  Get Started
                </button>
              </form>

              <a
                href="#features"
                className="rounded-lg border border-blue-700 px-8 py-3.5 font-semibold text-blue-700 hover:bg-blue-100"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">
              <div className="rounded-2xl bg-blue-100 p-8 text-center">
                <p className="text-6xl">+</p>
                <h3 className="mt-4 text-2xl font-bold text-blue-800">
                  Better Healthcare
                </h3>
                <p className="mt-3 text-slate-600">
                  Connecting patients with the right healthcare
                  professionals.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 p-4 text-center">
                  <p className="font-bold text-blue-700">Doctors</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Find specialists
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 text-center">
                  <p className="font-bold text-blue-700">Appointments</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Book with ease
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900">
              Everything You Need for Better Healthcare
            </h2>

            <p className="mt-4 text-slate-600">
              Manage your healthcare appointments in one convenient place.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-xl font-bold text-blue-700">
                Find Doctors
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                Explore available healthcare professionals and find
                doctors based on their departments and specializations.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-xl font-bold text-blue-700">
                Book Appointments
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                Schedule appointments with your preferred doctors
                based on their available time slots.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-xl font-bold text-blue-700">
                Manage Appointments
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                View your appointments, monitor their status and
                receive important appointment notifications.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl text-center">

          <h2 className="text-3xl font-bold text-slate-900">
            Getting Started Is Easy
          </h2>

          <p className="mt-4 text-slate-600">
            Three simple steps to manage your healthcare appointments.
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
                01
              </div>
              <h3 className="mt-5 text-xl font-bold">Access Your Account</h3>
              <p className="mt-3 text-slate-600">
                Access the healthcare platform through demo authentication.
              </p>
            </div>

            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
                02
              </div>
              <h3 className="mt-5 text-xl font-bold">Find a Doctor</h3>
              <p className="mt-3 text-slate-600">
                Browse doctors and explore available departments.
              </p>
            </div>

            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
                03
              </div>
              <h3 className="mt-5 text-xl font-bold">Book an Appointment</h3>
              <p className="mt-3 text-slate-600">
                Select an available time and manage your booking.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Take the First Step Towards Better Healthcare
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Join our platform and experience a simpler way of
          managing your healthcare appointments.
        </p>

        <form action={loginAction}>
          <button
            type="submit"
            className="mt-8 rounded-lg bg-white px-8 py-3.5 font-bold text-blue-700 hover:bg-blue-50"
          >
            Get Started Today
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 px-6 py-8 text-center text-slate-400">
        <p>
          © 2026 HealthCare Appointment System. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
