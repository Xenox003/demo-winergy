import Image from "next/image";

export default function Topbar() {
    return <header className={"w-full flex items-center justify-start border-background-border border-2"}>
        <Image src={"/logo.svg"} alt={"Logo"} width={80} height={80} className={"p-5"}/>
        <div>
            <h1 className={"text-teal-700 text-2xl"}>
                <span className={"font-bold "}>W</span>
                <span className={"font-bold "}>i</span>
                <span className={"font-bold "}>n</span>
                <span className={"text-green-600"}>e</span>
                <span className={"text-green-600"}>r</span>
                <span className={"text-green-600"}>g</span>
                <span className={"text-green-600"}>y</span>
            </h1>
            <p className={"text-xs text-green-800"}>Too much to loose</p>
        </div>
    </header>
}