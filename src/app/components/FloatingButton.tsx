import React from "react";
import { MessageCircle } from "lucide-react";

export default function FloatingButton() {
  return (
    <button className="fixed bottom-6 right-6 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition">
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
