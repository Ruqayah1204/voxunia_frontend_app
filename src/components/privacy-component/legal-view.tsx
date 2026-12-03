import { LegalBlock, LegalDocument } from "@/types/legal";
import { Top } from "./top";
import { Shield } from "lucide-react";


function Block({block}: {block: LegalBlock}) {
    switch (block.type) {
        case "p":
            return <p className="leading-7 text-muted-foreground text-sm">{block.text}</p>;
        case "list":
            return (
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
                    {block.items.map(i => (
                        <li key={i}>{i}</li>
                    ))}
                </ul>
            );
        case "note":
            return (
                <div className="rounded-lg border border-accent bg-accent/30 p-4 text-sm text-muted-foreground">
                    {block.text}
                </div>
            )
    }
}

export default function DocumentView({doc}: {doc: LegalDocument}) {

    return (
        <main className="">
            <Top
                title={doc.title}
                updated={doc.lastUpdated}
                summary={doc.summary}
                icon={<Shield className="mx-auto h-8 w-8 text-primary" />}
            />
            <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[220px_1fr] px-4 py-12">
                <div className="lg:sticky lg:top-24 lg:self-start bg-white border rounded-xl shadow-md p-6">
                <h3 className="mb-3 text-sm font-semibold">On this page</h3>
                <nav aria-label="On this page" className="">
                    <ol className="space-y-3 text-[13px] ">
                       {doc.sections.map((section) => {
                            const IconComponent = section.icon;
                            return (
                            <li key={section.id}>
                                <a href={`#${section.id}`} className="group text-muted-foreground hover:text-amber-600">
                                    <IconComponent className="inline-block mr-3 h-3 w-3" />
                                    {section.title}
                                </a>
                            </li>
                       )})} 
                    </ol>
                </nav>

                </div>
                <div className="space-y-10 bg-white border rounded-xl shadow-md p-6">
                    {doc.sections.map(section => {
                        const IconComponent = section.icon;
                        return (
                            <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                                <h2 className="text-xl font-semibold flex items-center">
                                    <IconComponent className="inline-block mr-2 h-5 w-5 text-amber-600" />
                                    {section.title}
                                </h2>
                                {section.blocks.map((block, index) => (
                                    <Block key={index} block={block} />
                                ))}
                            </section>
                        )
                    })}
                </div>
            </div>
        </main>
    )
}