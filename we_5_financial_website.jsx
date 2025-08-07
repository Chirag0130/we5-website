import React from "react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 p-6">
      <header className="bg-blue-900 text-white py-8 px-6 rounded-2xl shadow-lg mb-10">
        <h1 className="text-4xl font-bold">WE5 Financial Services LLP</h1>
        <p className="text-lg mt-2">Your Trusted Loan Partner Across India</p>
        <a href="#apply" className="mt-4 inline-block bg-white text-blue-900 font-semibold px-6 py-2 rounded-xl shadow hover:bg-gray-100">Apply Now</a>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Top Offers from Banks & NBFCs</h2>
        <div className="grid md:grid-cols-2 gap-6 text-base">
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-bold">HDFC Bank</h3>
            <p>Personal Loan from 10.25% p.a.</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-bold">Axis Bank</h3>
            <p>Personal Loan from 10.29% p.a.</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-bold">Aditya Birla Finance</h3>
            <p>Loans starting at 10.50% p.a.</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-bold">Bajaj Finserv</h3>
            <p>Flexible loans and top-up options</p>
          </div>
          <div className="p-4 border rounded-xl shadow-sm">
            <h3 className="font-bold">IDFC First, Kotak, Tata Capital</h3>
            <p>Attractive offers with fast disbursal</p>
          </div>
        </div>
      </section>

      <section id="apply" className="bg-gray-100 rounded-xl p-6 shadow-md mb-12">
        <h2 className="text-2xl font-semibold mb-4">Apply for a Loan</h2>
        <form
          action="https://formspree.io/f/xovlpvow"
          method="POST"
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <input type="text" name="name" placeholder="Full Name" required className="p-3 rounded-xl border border-gray-300" />
          <input type="email" name="email" placeholder="Email Address" required className="p-3 rounded-xl border border-gray-300" />
          <input type="tel" name="phone" placeholder="Phone Number" required className="p-3 rounded-xl border border-gray-300" />
          <input type="text" name="loan_type" placeholder="Loan Type (e.g. Personal, OD)" className="p-3 rounded-xl border border-gray-300" />
          <input type="text" name="amount" placeholder="Loan Amount Needed" className="p-3 rounded-xl border border-gray-300" />
          <textarea name="message" placeholder="Additional Notes" className="col-span-1 md:col-span-2 p-3 rounded-xl border border-gray-300"></textarea>
          <button type="submit" className="col-span-1 md:col-span-2 bg-blue-900 text-white p-3 rounded-xl hover:bg-blue-800">
            Submit Application
          </button>
        </form>
      </section>

      <section className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-base space-y-2">
            <li>Lowest Interest Rates starting from 10.25% p.a.</li>
            <li>Instant Loan Approvals</li>
            <li>Same-Day Processing</li>
            <li>Personal Loan & Overdraft Services</li>
            <li>Trusted by Top Banks and NBFCs</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
          <p className="text-base mb-2">Chirag Desai – Founder, CEO</p>
          <p className="text-base mb-2">📞 9373353516 / 8956796069</p>
          <p className="text-base mb-2">✉️ chiragdesai0130@gmail.com</p>
          <p className="text-base">📍 Pan-India Services</p>
        </div>
      </section>

      <footer className="text-center mt-12 text-sm text-gray-500">
        © 2025 WE5 Financial Services LLP. All rights reserved.
      </footer>
    </main>
  );
}
