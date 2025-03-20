export function CardFeatured(props) {
  return (
    <div className="relative bg-gray-500 p-10 h-[400px]">
      <div className="absolute bottom-10 flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-5">
        <h4 className="text-white">{props.title}</h4>
        <p className="text-white">{props.description}</p>
        <div>
          <button className="bg-orange-500 px-6 py-2 rounded-sm text-white cursor-pointer">
            Comprar agora
          </button>
        </div>
      </div>
    </div>
  );
}
