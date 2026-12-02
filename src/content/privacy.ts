import type { LegalDocument } from "@/types/legal";
import { LEGAL } from "./config";
import { Baby, BadgeCheck, Database, FileClock, FilePen, FileText, Globe, Mail, Settings, ShieldBan, ShieldCheck, UserCheck, } from "lucide-react";

export const privacyPolicy: LegalDocument = {
    title: "Privacy Policy",
    summary: `We collect only what ${LEGAL.product} needs to work. We don't sell your data or use it for ads. You can ask us to see, fix or delete your data at any time.`,
    lastUpdated: `${LEGAL.lastUpdated}`,
    sections: [
        {
            id: "who-we-are",
            icon: FileText,
            title: "Who we are",
            blocks: [
                {
                    type: "p",
                    text: `Welcome to ${LEGAL.product}! This Privacy Policy explains how we collect, use, and protect your personal information when you use our services. By using ${LEGAL.product}, you agree to the terms outlined in this policy.`,
                },
                {
                    type: "p",
                    text: `By using ${LEGAL.product}, you agree to the collection and use of information in accordance with this policy. We are committed to protecting your privacy and ensuring your personal information is handled responsibly.`
                }
            ]
        },
        {
            id: "data-collection",
            icon: Database,
            title: "Data Collection",
            blocks: [
                { type: "p", text: "If you are an organizer (you create an account), we collect:" },
                {
                    type: "list",
                    items: [
                        "Your name and email address",
                        "Your password, which we stored in a hashed format that we cannot read",
                        "The groups, sessions and cover images you create",
                        "The questions, comments and moderation actions you make in your sessions",
                    ]
                },
                { type: "p",text: "If you are an attendee (no account needed), we collect:" },
                {
                    type: "list",
                    items: [
                        "A display name, only if you choose to enter one. If you don't, you stay anonymous.",
                        "The fact that you joined a session so organizers can see how many people attended",
                        "The questions, comments and votes you submit in that session,",
                        "An anonymous token in your browser, so the session remembers what you have voted on",
                    ]
                },
                { type: "p",text: "When anyone visits the site, we also receive:" },
                {
                    type: "list",
                    items: [
                        "Basic technical information, such as browser type, device type and IP address, which our hosting providers record in their logs",
                        "Page-visit counts from Vercel Web Analytics, which we use to understand how the site is used.",
                    ]
                },
                { type: "p",text: "We don't currently collect payment details, your precise location, or your phone contacts" },
            ]
        },
        {
            id: "why-we-use-it",
            icon: Settings,
            title: "Use of Data",
            blocks: [
                { type: "p", text: "We use personal data for these purposes, and each has a legal basis:" },
                {
                    type: "list",
                    items: [
                        "To create your account and run your sessions (to provide the service you asked for)",
                        "To keep Voxunia secure and prevent abuse (our legitimate interest)",
                        "To understand how Voxunia is used and improve it, using counts and statistics (our legitimate interest)",
                        "To do anything optional that we ask your permission for (your consent, which you can withdraw at any time)",
                    ],
                },
                {
                    type: "p",
                    text: "We do not sell personal data, and we do not use it for advertising.",
                },
            ],
        },
        {
            id: "who-can-see-what",
            icon: ShieldBan,
            title: "Who can see what",
            blocks: [
                {
                    type: "list",
                    items: [
                        "People in a session can see the questions and comments posted there, with the display name of whoever posted them (or Anonymous).",
                        "Organizers can see the questions, comments, votes and attendance numbers for their own sessions.",
                        "Anyone who has a session's join link or code can join it. A private session is only as private as the link you share.",
                    ],
                },
                {
                    type: "note",
                    text: "Please don't put sensitive personal information, such as health details or phone numbers, in questions or comments. Other people in the session can see them.",
                },
            ],
        },
        {
            id: "who-we-share-with",
            icon: BadgeCheck,
            title: "Who we share it with",
            blocks: [
                {
                    type: "p",
                    text: "We use trusted service providers to run Voxunia. They handle data only to provide their service to us:",
                },
                {
                    type: "list",
                    items: [
                        "Vercel: hosts the website and provides page-visit analytics",
                        "Render: hosts our server",
                        "Neon: stores our database",
                        "Cloudinary: stores images that organizers upload",
                    ],
                },
                {
                    type: "p",
                    text: "We don't sell or rent personal data. We may share data if the law requires it, for example in response to a valid order from a Nigerian authority.",
                },
            ],
        },
        {
            id: "international-transfers",
            icon: Database,
            title: "Data storage",
            blocks: [
                {
                    type: "p",
                    text: "Some of our providers store or process data on servers outside Nigeria. When this happens, we choose providers that apply data protection safeguards, and we take steps to keep your data protected in line with the Nigeria Data Protection Act 2023.",
                },
            ],
        },
        {
            id: "how-long-we-keep-it",
            icon: FileClock,
            title: "How long we keep it",
            blocks: [
                {
                    type: "list",
                    items: [
                        "Account data (name and email): kept while your account is active, and deleted when you ask us to delete it.",
                        `Session content (questions, comments, votes and display names): kept for up to ${LEGAL.retentionMonths} months after a session ends, then deleted or anonymised so it can no longer be linked to a person. Organizers can delete their own sessions earlier.`,
                        "Statistics: totals such as the number of attendees, questions and votes per session contain no personal details. We may keep these for as long as they help us understand and improve Voxunia.",
                    ],
                },
                {
                    type: "p",
                    text: "If you ask us to delete your data, we will, unless the law requires us to keep something.",
                },
            ],
        },
        {
            id: "security",
            icon: ShieldCheck,
            title: "Keeping your data safe",
            blocks: [
                {
                    type: "p",
                    text: "We protect your data with encrypted connections (HTTPS), hashed passwords and restricted access to our systems. No system is completely secure, so we can't promise absolute security.",
                },
                {
                    type: "p",
                    text: "If a data breach is likely to put people's rights and freedoms at risk, we will report it to the Nigeria Data Protection Commission (NDPC) within 72 hours of becoming aware of it, and we will tell affected people where the law requires.",
                },
            ],
        },
        {
            id: "your-rights",
            icon: UserCheck,
            title: "Your rights",
            blocks: [
                { type: "p", text: "Under Nigerian data protection law, you have the right to:" },
                {
                    type: "list",
                    items: [
                        "Ask for a copy of the personal data we hold about you",
                        "Ask us to correct data that is wrong",
                        "Ask us to delete your data",
                        "Ask us to restrict how we use your data, or object to it",
                        "Ask for your data in a portable format",
                        "Withdraw your consent, where we rely on it",
                    ],
                },
                {
                    type: "p",
                    text: `To use any of these rights, email ${LEGAL.email}. We aim to reply within 30 days.`,
                },
                {
                    type: "p",
                    text: "If you joined a session without an account, we can't identify you automatically. Tell us the session, the approximate date and the display name you used, so we can find your data.",
                },
                {
                    type: "p",
                    text: "You also have the right to complain to the Nigeria Data Protection Commission (NDPC) at ndpc.gov.ng if you believe we have handled your data unlawfully.",
                },
            ],
        },
        {
            id: "children",
            icon: Baby,
            title: "Children",
            blocks: [
                {
                    type: "p",
                    text: `${LEGAL.product} is not meant for anyone under ${LEGAL.minAge}, and we do not knowingly collect personal data from children. If you believe a child has given us their data, email ${LEGAL.email} and we will delete it.`,
                },
            ],
        },
        {
            id: "browser-storage",
            icon: Globe,
            title: "Cookies",
            blocks: [
                {
                    type: "p",
                    text: "We use your browser's storage to keep you signed in while you use the site (organizers are signed out when the tab closes) and to remember your participation in a session. We don't use advertising or tracking cookies.",
                },
            ],
        },
        {
            id: "changes",
            icon: FilePen,
            title: "Changes to this policy",
            blocks: [
                {
                    type: "p",
                    text: "We may update this policy from time to time. The date at the top shows when it last changed. If we make a significant change, we will tell you on the site or by email.",
                },
            ],
        },
        {
            id: "contact",
            icon: Mail,
            title: "Contact us",
            blocks: [
                {
                    type: "p",
                    text: `${LEGAL.product}, ${LEGAL.location}. Email: ${LEGAL.email}`,
                },
            ],
        },
    ]
}