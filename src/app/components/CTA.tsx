import React from "react";

export default function CTA() {
  return (
    <section className="bg-red-600 py-16 text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Siap Mengirim Paket?
      </h2>
      <p className="mb-6 text-lg">
        Gunakan layanan Lion Parcel untuk pengiriman cepat, aman, dan terpercaya.
      </p>
      <button className="px-6 py-3 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-100 transition">
        Mulai Kirim Sekarang
      </button>
    </section>
  );
}
