import { LucideIcon } from "lucide-react";

export type LegalBlock = 
| {type: "p"; text: string}
| {type: "list"; items: string[]}
| {type: "note"; text: string}


export type LegalSection = {
    id: string;  // for linking to the section
    icon: LucideIcon; // for the icon to display next to the section title
    title: string;
    blocks: LegalBlock[];
}

export type LegalDocument = {
    title: string;
    summary: string;
    lastUpdated: string;
    sections: LegalSection[];
}