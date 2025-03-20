export function Ads() {
  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden">
      <div className="relative w-full h-[200px] md:h-[300px] bg-gray-100 flex items-center justify-center">
        <div className="max-w-lg text-center flex flex-col items-center justify-center gap-2">
          <h2 className="text-3xl w-70 font-bold text-gray-800">
            Level Up Your Gaming Experience
          </h2>
          <p className="text-sm text-gray-400 font-semibold w-70">
            From immersive sound to precise controls—everything you need to win
          </p>
          <button className="bg-orange-500 text-white px-6 py-3 rounded-sm text-sm shadow-lg cursor-pointer">Comprar agora</button>
        </div>
      </div>
    </div>
  );
}
