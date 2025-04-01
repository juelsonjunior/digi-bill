import {
  IconPhoneFilled,
  IconMailOpenedFilled,
  IconMapPinFilled,
} from "@tabler/icons-react";

export default function Contact() {
  return (
    <div className="py-12">
      <div className="flex justify-center mb-8">
        <span className="text-3xl font-bold">Contactos</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconPhoneFilled className="mx-auto text-orange-500 mb-4" size={32} />
          <p className="font-medium">(+244) 999 999 999</p>
        </div>

        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconMailOpenedFilled
            className="mx-auto text-orange-500 mb-4"
            size={32}
          />
          <p className="font-medium">e-mail: empresa@gmail.com</p>
        </div>

        <div className="border rounded-lg p-6 text-center shadow-sm bg-gray-100 dark:bg-gray-900">
          <IconMapPinFilled
            className="mx-auto text-orange-500 mb-4"
            size={32}
          />
          <p className="font-medium">Luanda, localização</p>
        </div>
      </div>
    </div>
  );
}
