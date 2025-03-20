export function Footer() {
  return (
    <footer className="py-3 max-w-[1000px] mx-auto">
      <div className="flex justify-center items-center">
        <p className="text-xs">Todos os direitos reservados &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
