import React from "react";

export default function Hero() {
  return (
    <section className="relative h-96 bg-gradient-to-r from-red-600 to-red-700 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-red-400/30 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-red-300/40 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-red-200/50 rounded-full animate-ping"></div>
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="text-center w-full">
          <div className="bg-yellow-400 text-black px-6 py-2 rounded-full inline-block mb-6 font-semibold animate-bounce">
            BIG PACK FAST
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            BIG PAKETNYA<br />FAST SAMPAINYA
          </h1>
          <p className="text-xl text-red-100 mb-8">
            Layanan pengiriman cepat dan terpercaya untuk seluruh Indonesia
          </p>
        </div>
      </div>
    </section>
  );
}
