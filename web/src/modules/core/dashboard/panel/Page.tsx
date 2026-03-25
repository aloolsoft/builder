import { AppSidebar } from "./AppSidebar"
import { Toaster } from 'react-hot-toast';

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {Navbar} from "./Navbar";

import MainContent  from "./MainContent";
import { ContentLayout } from "./content-layout";


export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar onNavItemClick={title => (title)} />
      
     
      <SidebarInset className="h-full">
        <Navbar title="Admin Panel"  />
        {/* <ContentLayout > */}
        <div className="h-full overflow-auto bg-accent/20">
          <MainContent />
        </div>
        
        {/* </ContentLayout> */}
        <Toaster position="top-right"/>
      </SidebarInset>
    </SidebarProvider>
  )
}
