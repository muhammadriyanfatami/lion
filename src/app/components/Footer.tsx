import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Lion Parcel</h3>
          <p>
            Layanan pengiriman cepat, aman, dan terpercaya ke seluruh
            Indonesia.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Navigasi</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Layanan</a></li>
            <li><a href="#" className="hover:text-white">Promo</a></li>
            <li><a href="#" className="hover:text-white">Agen</a></li>
            <li><a href="#" className="hover:text-white">Kontak</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Hubungi Kami</h4>
          <p>Email: support@lionparcel.com</p>
          <p>Telp: (021) 123-456</p>
        </div>
      </div>
      <div className="text-center mt-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} Lion Parcel. All rights reserved.
      </div>
    </footer>
  );
}
