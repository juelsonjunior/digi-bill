export function Footer() {
  return (
    <footer className="flex flex-col gap-10 mt-20 px-6 md:px-0">
      <div className="max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-4">
          <h4 className="text-2xl font-bold">
            <span className="text-orange-500">D</span>igiBill
          </h4>
          <p className="text-sm text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque,
            quasi voluptate possimus iure, incidunt hic sapiente itaque sed
            amet, cumque laborum quis.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold">Links</h4>
          <ul className="flex flex-col gap-3">
            <li className="text-gray-500 text-sm">Início</li>
            <li className="text-gray-500 text-sm">Sobre Nós</li>
            <li className="text-gray-500 text-sm">Contato</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold">Entre em contato</h4>
          <p className="text-gray-500 text-sm">(+244) 999 999 999</p>
          <p className="text-gray-500 text-sm">contact@digibill.com</p>
        </div>
      </div>
      <div className="flex justify-center items-center border-t py-3">
        <p className="text-sm text-gray-500 font-semibold">
          Todos os direitos reservados &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
