import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import DocumentView from "@/components/privacy-component/legal-view";
import { termsOfService } from "@/content/terms";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "The terms and conditions governing your use of the Voxunia platform.",
}


export default function Terms(){
   
  return (
        <div className="min-h-screen">
            <Header variant="landing" />
            <DocumentView doc={termsOfService}/>
            <Footer/>
        </div>
        
    );
}