import {
    ChevronRight,
    User,
    Bell,
    Lock,
    Shield,
    HelpCircle,
    PenIcon,
    UserIcon,
    LogOutIcon
} from "lucide-react";
import Button from "@/components/common/button";

const menuItems = [
    {
        heading: "Allgemein",
        items: [
            {icon: <User size={20}/>, label: "Benutzerinformationen", href: "#"},
            {icon: <Bell size={20}/>, label: "Benachrichtigungen", href: "#"},
            {icon: <Lock size={20}/>, label: "Datenschutz", href: "#"}
        ]
    },
    {
        heading: "Sicherheit",
        items: [
            {icon: <Shield size={20}/>, label: "Kennwort & Sicherheit", href: "#"},
            {icon: <HelpCircle size={20}/>, label: "Hilfe & Support", href: "#"}
        ]
    }
];

export default function Page() {

    return <div className="max-w-2xl mx-auto p-6 pt-12 overflow-auto">
        <div className="flex items-center justify-center mb-8">
            <div className="relative">
                <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
                    <UserIcon size={40} className="text-secondary-foreground"/>
                </div>
                <Button className="absolute bottom-0 right-0 rounded-full p-2">
                    <PenIcon size={16}/>
                </Button>
            </div>
        </div>

        {menuItems.map((section, i) => (
            <div key={i} className="mb-8">
                <h2 className="text-foreground/60 text-sm font-semibold mb-2 px-4">
                    {section.heading}
                </h2>
                <div className="bg-background rounded-xl shadow-sm">
                    {section.items.map((item, j) => (
                        <a
                            key={j}
                            href={item.href}
                            className="flex items-center justify-between p-4 border-b last:border-b-0"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-foreground/60">{item.icon}</span>
                                <span>{item.label}</span>
                            </div>
                            <ChevronRight size={20} className="text-secondary-foreground"/>
                        </a>
                    ))}
                </div>
            </div>
        ))}

        <button className={"inline-flex gap-2 items-center justify-center w-full p-2 text-destructive rounded-xl shadow-sm"}>
            <LogOutIcon size={15}/>
            Abmelden
        </button>
    </div>
}