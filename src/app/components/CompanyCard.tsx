import Image from "next/image";
import {HeartIcon, MapPinIcon, SendIcon} from "lucide-react";

export type Tag = "electricity" | "gas" | "water" | "oil" | "wind" | "renewable" | "solar" | "heat"

export type CompanyCardProps = {
    name: string;
    description: string;
    imageUrl: string;
    tags: Tag[];
    energyAmountKilowattHours: number;
}

function renderTag(tag : Tag) {
    return <span className={"bg-primary text-white px-2 py-1 rounded-full"}>{tag}</span>
}

export default function CompanyCard(props : CompanyCardProps) {
    return <div className={""}>
        <div className={"p-1 px-4 w-full flex justify-between items-center"}>
            <h2 className={"font-semibold"}>{props.name}</h2>
            <div className={"flex items-center gap-1"}>
                <MapPinIcon className={"h-4 w-4"}/>
                <span className={"text-sm"}>Eichstätt</span>
            </div>
        </div>
        <Image src={props.imageUrl} alt={props.name} width={500} height={500} className={"w-full"}/>
        <div className={"flex justify-between p-1 pt-2 px-4"}>
            <div className={"flex gap-3"}>
                <HeartIcon/>
                <SendIcon/>
            </div>
            <p>{props.energyAmountKilowattHours} kWh</p>
        </div>
        <div className={"border-b border-background-border px-4 py-2 text-sm pb-4"}>
            <p>{props.description}</p>
            {props.tags.map((tag, index) => <span className={"pr-1 font-semibold"} key={index}>#{tag}</span>)}
        </div>
    </div>
}