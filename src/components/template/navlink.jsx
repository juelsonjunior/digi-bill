import Link from "next/link";

export function NavLink(props){
    return (
        <div>
            <Link href={props.href}>{props.text}</Link>
        </div>
    )
}