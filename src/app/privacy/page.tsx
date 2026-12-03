import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import DocumentView from "@/components/privacy-component/legal-view";
import { privacyPolicy } from "@/content/privacy";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Voxunia collects, uses and protect your personal information. Read our privacy policy to learn more.",
}


export default function Privacy(){
   
  return (
        <div className="min-h-screen">
            <Header variant="landing" />
            <DocumentView doc={privacyPolicy}/>
            <Footer/>
        </div>
        
    );
}