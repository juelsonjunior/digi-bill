"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/service/firebase";

export function Ads() {
  const [adsData, setAdsData] = useState({
    title: "Anúncios sobre produto",
    subtitle: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    image: "ads.jpeg"
  });

  useEffect(() => {
    const loadAdsData = async () => {
      try {
        const adsRef = doc(db, "config", "ads");
        const adsSnap = await getDoc(adsRef);
        if (adsSnap.exists()) {
          setAdsData(adsSnap.data());
        }
      } catch (error) {
        console.error("Erro ao carregar dados do anúncio:", error);
      }
    };

    loadAdsData();
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto rounded-2xl overflow-hidden">
      <div className="relative w-full h-[250px] md:h-[350px] flex items-center justify-center px-6 md:px-12">
        <div
          className="absolute inset-0 blur-sm"
          style={{
            backgroundImage: `url(/ads/${adsData.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="max-w-lg text-center flex flex-col items-center justify-center gap-4 relative z-10">
          <h2 className="text-3xl font-bold text-white">
            {adsData.title}
          </h2>
          <p className="text-sm text-gray-200 font-medium">
            {adsData.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
