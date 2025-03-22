import { Main } from "@/components/template/main";

export default function Layout(props) {
  return (
    <Main>
      <div className="max-w-[1000px] mx-auto py-4">{props.children}</div>
    </Main>
  );
}
