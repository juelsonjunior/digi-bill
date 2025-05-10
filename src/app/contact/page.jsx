"use client";

import {
  IconPhoneFilled,
  IconMailOpenedFilled,
  IconMapPinFilled,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { db } from "@/service/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Contact() {
  const [contactData, setContactData] = useState({
    phone: "(+244) 999 999 999",
    email: "empresa@gmail.com",
    location: "Luanda, localização",
  });

  useEffect(() => {
    const loadContactData = async () => {
      try {
        const contactRef = doc(db, "config", "contact");
        const contactSnap = await getDoc(contactRef);
        if (contactSnap.exists()) {
          setContactData(contactSnap.data());
        }
      } catch (error) {
        console.error("Erro ao carregar dados de contato:", error);
      }
    };

    loadContactData();
  }, []);

  return (
    <div className="py-12">
      <div className="flex justify-center mb-8">
        <span className="text-3xl font-bold">Contactos</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconPhoneFilled className="mx-auto text-orange-500 mb-4" size={32} />
          <p className="font-medium">{contactData.phone}</p>
        </div>

        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconMailOpenedFilled
            className="mx-auto text-orange-500 mb-4"
            size={32}
          />
          <p className="font-medium">e-mail: {contactData.email}</p>
        </div>

        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconMapPinFilled
            className="mx-auto text-orange-500 mb-4"
            size={32}
          />
          <p className="font-medium">{contactData.location}</p>
        </div>
      </div>
    </div>
  );
}
