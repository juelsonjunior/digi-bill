import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function Main(props) {
  return (
    <div className="h-screen flex flex-col px-4">
      <div className="border-b ">
        <Navbar />
      </div>

      <div className="flex-1">{props.children}</div>

      <Footer />
    </div>
  );
}
