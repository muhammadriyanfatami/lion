import React from "react";
import { Clock, Shield, Truck } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Truck className="w-10 h-10 text-red-600" />,
      title: "Jangkauan Luas",
      desc: "Mengirim ke seluruh pelosok Indonesia dengan mudah.",
    },
    {
      icon: <Clock className="w-10 h-10 text-red-600" />,
      title: "Pengiriman Cepat",
      desc: "Layanan ekspedisi kilat sampai ke tujuan.",
    },
    {
      icon: <Shield className="w-10 h-10 text-red-600" />,
      title: "Aman & Terpercaya",
      desc: "Barang dijamin aman dengan tracking real-time.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Mengapa Pilih Lion Parcel?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
