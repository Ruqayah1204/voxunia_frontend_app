import type { LegalDocument } from "@/types/legal";
import { LEGAL } from "./config";
import { BadgeCheck, CircleStop, Database, FileClock, FileCode, FilePen, FileText, Globe, GlobeCheck, LockOpen, Mail, ShieldBan, ShieldCheck, ShieldUser, UserCog, } from "lucide-react";

export const termsOfService: LegalDocument = {
    title: "Terms of Service",
    summary: "Use Voxunia respectfully, keep your account secure, and only post content you are allowed to share. Voxunia is free and still early, so we can't promise it will always be available.",
    lastUpdated: LEGAL.lastUpdated,
    sections: [
        {
            id: "agreement",
            icon: FileText,
            title: "Agreeing to these Terms",
            blocks: [
                {
                    type: "p",
                    text: `By creating an account or using ${LEGAL.product}, you agree to these Terms of Service and to our Privacy Policy. If you don't agree, please don't use the service.`,
                },
            ]
        },
        {
            id: "the-service",
            icon: Database,
            title: "The Service",
            blocks: [
                { 
                    type: "p", 
                    text: `${LEGAL.product} lets organizers run live Q&A and voting sessions, and lets attendee join, ask questions and vote.` 
                },
                { 
                    type: "p", 
                    text: `${LEGAL.product} is free and still at an early stage. Features may change, and we may pause or end parts of the service. We will try to give notice of significant changes.` 
                },
            ]
        },
        {
            id: "accounts",
            icon: UserCog,
            title: "Accounts",
            blocks: [
                { 
                    type: "p", 
                    text: `Organizers need an account. You must be at least ${LEGAL.minAge} years old to create one.` 
                },
                {
                    type: "list",
                    items: [
                        "Give us accurate information.",
                        "Keep your password secure.",
                        "You are responsible for activity on your account.",
                        `Tell us at ${LEGAL.email} if you think someone else is using your account.`,
                    ],
                },
            ],
        },
        {
            id: "attendees",
            icon: LockOpen,
            title: "Attendees",
            blocks: [
                {
                    type: "p",
                    text: "Attendees don't need an account. Attendees must follow these Terms and the rules set by the session's organizer. Organizers control their own sessions, including who can join and which content stays visible.",
                },
            ],
        },
        {
            id: "acceptable-use",
            icon: BadgeCheck,
            title: "Acceptable use",
            blocks: [
                { type: "p", text: `You agree not to use ${LEGAL.product} to:` },
                {
                    type: "list",
                    items: [
                        "Post content that is unlawful, threatening, harassing, hateful, defamatory or sexually explicit",
                        "Post content that infringes someone else's rights, including copyright",
                        "Pretend to be another person or organisation",
                        "Send spam, or post repeated off-topic or abusive content",
                        "Collect other people's personal information without a lawful reason",
                        "Try to hack, overload, scrape, reverse-engineer or disrupt the service",
                    ],
                },
            ],
        },
        {
            id: "organizer-responsibilities",
            icon: Database,
            title: "Organizer responsibilities",
            blocks: [
                {
                    type: "p",
                    text: "If you are an organizer, you are responsible for how you run your sessions. This includes moderating questions and comments, and making sure you have the right to hold the event and share its content.",
                },
                {
                    type: "p",
                    text: `If you use information from your sessions outside ${LEGAL.product}, you are responsible for handling it lawfully, including under the Nigeria Data Protection Act 2023.`,
                },
            ],
        },
        {
            id: "your-content",
            icon: FileClock,
            title: "Your content",
            blocks: [
                {
                    type: "p",
                    text: `You keep ownership of the content you post on ${LEGAL.product}, such as questions, comments and cover images. By posting it, you give us a limited permission to store, display and process it, only to run the service. You confirm that you have the right to share it.`,
                },
            ],
        },
        {
            id: "moderation",
            icon: ShieldCheck,
            title: "Removing & closing accounts",
            blocks: [
                {
                    type: "p",
                    text: "We may remove content, or suspend or close accounts, that break these Terms, harm others or put the service at risk. Where it is reasonable, we will tell you why.",
                },
            ],
        },
        {
            id: "our-property",
            icon: FileCode,
            title: "Our property",
            blocks: [
                {
                    type: "p",
                    text: `The ${LEGAL.product} name, logo, design and software belong to ${LEGAL.company}. You may not copy, resell or use them without our written permission, except as these Terms allow.`,
                },
            ],
        },
        {
            id: "availability",
            icon: GlobeCheck,
            title: "Availability",
            blocks: [
                {
                    type: "p",
                    text: `We work to keep ${LEGAL.product} running, but we provide it "as is" and "as available". We don't promise that it will always work, be error-free or be free of interruptions.`,
                },
                {
                    type: "note",
                    text: "For important events, have a backup plan in case the service is unavailable.",
                },
            ],
        },
        {
            id: "liability",
            icon: Globe,
            title: "Limits on our responsibility",
            blocks: [
                {
                    type: "p",
                    text: "To the extent Nigerian law allows, we are not responsible for indirect or consequential losses, such as lost data, lost profit or a disrupted event.",
                },
                {
                    type: "p",
                    text: `Our total responsibility for any claim is limited to the amount you paid us in the previous 12 months. While ${LEGAL.product} is free, that amount is zero.`,
                },
                {
                    type: "p",
                    text: "Nothing in these Terms removes any right or responsibility that the law does not allow to be removed.",
                },
            ],
        },
        {
            id: "ending",
            icon: CircleStop,
            title: "Ending of use",
            blocks: [
                {
                    type: "p",
                    text: `You can stop using ${LEGAL.product} at any time. To delete your account, email ${LEGAL.email}. We may end or limit your access if you break these Terms.`,
                },
            ],
        },
        {
            id: "privacy",
            icon: ShieldUser,
            title: "Privacy",
            blocks: [
                {
                    type: "p",
                    text: "Our Privacy Policy explains how we handle personal data. You can read it at /privacy.",
                },
            ],
        },
        {
            id: "changes",
            icon: FilePen,
            title: "Changes to these Terms",
            blocks: [
                {
                    type: "p",
                    text: `We may update these Terms. The date at the top shows the latest version. If we make a significant change, we will tell you on the site or by email. If you keep using ${LEGAL.product} after a change, you accept the updated Terms.`,
                },
            ],
        },
        {
            id: "governing-law",
            icon: ShieldBan,
            title: "Governing law",
            blocks: [
                {
                    type: "p",
                    text: "These Terms are governed by the laws of the Federal Republic of Nigeria. If there is a disagreement, please email us first so we can try to resolve it. If we can't, the courts in Ogun State, Nigeria, may hear the dispute.",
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