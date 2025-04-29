import { PulseLoader } from "react-spinners";

export default function LoadingLogin() {
  return (
    <div className="flex justify-center items-center flex-col h-screen bg-black">
      <PulseLoader color="#3498db" size={20} />
      <p className="mt-4 text-lg font-semibold text-gray-700">Carregando...</p>
    </div>
  );
}
