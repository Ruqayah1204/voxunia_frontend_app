"use client"

import { Header } from "@/components/header";
import DocumentView from "@/components/privacy-component/legal-view";
import { privacyPolicy } from "@/content/privacy";




export default function Privacy(){
   
  return (
        <div className="min-h-screen">
            <Header variant="landing" />
            <DocumentView doc={privacyPolicy}/>
        </div>
        
    );
}