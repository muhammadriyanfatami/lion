"use client";

import React, { useState } from "react";

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState("lacak");

  const tabs = [
    { id: "lacak", label: "Lacak Paket" },
    { id: "ongkir", label: "Cek Ongkir" },
    { id: "agen", label: "Lokasi Agen" },
  ];

  return (
    <section className="bg-white shadow-sm rounded-xl max-w-4xl mx-auto -mt-12 relative z-20">
      <div className="border-b">
        <nav className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-center font-medium ${
                activeTab === tab.id
                  ? "border-b-2 border-red-600 text-red-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        {activeTab === "lacak" && (
          <div>
            <p className="mb-2 font-semibold">Masukkan Nomor Resi</p>
            <input
              type="text"
              placeholder="Contoh: JNE123456789"
              className="w-full border px-4 py-2 rounded-lg"
            />
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors w-full mt-4">
              Lacak Sekarang
            </button>
          </div>
        )}
        {activeTab === "ongkir" && (
          <div>
            <p className="mb-2 font-semibold">Masukkan Detail Pengiriman</p>
            <input
              type="text"
              placeholder="Kota asal"
              className="w-full border px-4 py-2 rounded-lg mb-2"
            />
            <input
              type="text"
              placeholder="Kota tujuan"
              className="w-full border px-4 py-2 rounded-lg mb-2"
            />
            <input
              type="number"
              placeholder="Berat (kg)"
              className="w-full border px-4 py-2 rounded-lg mb-2"
            />
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors w-full mt-2">
              Cek Ongkir
            </button>
          </div>
        )}
        {activeTab === "agen" && (
          <div>
            <p className="mb-2 font-semibold">Cari Agen Terdekat</p>
            <input
              type="text"
              placeholder="Masukkan kota / kode pos"
              className="w-full border px-4 py-2 rounded-lg"
            />
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors w-full mt-4">
              Cari Agen
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
