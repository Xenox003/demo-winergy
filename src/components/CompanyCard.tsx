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

// Extended props: tile renders a compact image-first card (used in search grid)
// row renders a compact list item (avatar left, details right)
type CompanyCardExtendedProps = CompanyCardProps & { tile?: boolean; row?: boolean };

export default function CompanyCard(props : CompanyCardExtendedProps) {
    if (props.tile) {
        return (
            <div className="relative w-full overflow-hidden rounded-md">
                <Image
                    src={props.imageUrl}
                    alt={props.name}
                    width={300}
                    height={300}
                    className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/40 text-white text-[10px] px-2 py-1 flex items-center justify-between">
                    <span className="truncate pr-2">{props.name}</span>
                    <span className="opacity-90">{props.energyAmountKilowattHours} kWh</span>
                </div>
            </div>
        );
    }

    if (props.row) {
        return (
            <div className="flex items-center gap-3 px-3 py-2 border-b border-background-border">
                <div className="shrink-0">
                    <Image
                        src={props.imageUrl}
                        alt={props.name}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover"
                    />
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm truncate pr-2">{props.name}</h3>
                        <span className="text-xs text-foreground/70 whitespace-nowrap">{props.energyAmountKilowattHours} kWh</span>
                    </div>
                    <p className="text-xs text-foreground/70 line-clamp-1">{props.description}</p>
                    <div className="mt-1 text-[10px] text-foreground/60 truncate">
                        {props.tags.map((tag, i) => (
                            <span key={i} className="mr-1">#{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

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