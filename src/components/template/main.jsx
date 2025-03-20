import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function Main(props) {
  return (
    <div className="h-screen flex flex-col">
      <div className="border-b border-b-gray-400">
        <Navbar />
      </div>

      <div className="flex-1">{props.children}</div>

      <div className="border-t border-t-gray-400">
        <Footer />
      </div>
    </div>
  );
}
