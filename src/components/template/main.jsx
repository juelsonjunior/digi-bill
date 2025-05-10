import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { useEffect } from "react";
import { recordVisit } from "@/service/analytics";

export function Main(props) {
  useEffect(() => {
    recordVisit();
  }, []);

  return (
    <div className="max-w-[1000px] mx-auto h-screen flex flex-col px-4 pt-16">
      <div className="border-b">
        <Navbar />
      </div>

      <div className="flex-1 py-4">{props.children}</div>

      <Footer />
    </div>
  );
}
