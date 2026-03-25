import { ModeToggle } from "@/utils/ModeToggle";
import { NavUser } from "@/auth/nav-user";
import { SheetMenu } from "./SheetMenu";
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import DoctypeSearch from "./DoctypeSearch"
import ActionSearchBar from "@/components/extensions/search";



interface NavbarProps {
  title: string;
}

export function Navbar({ title }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-4 sm:mx-8 flex h-14 items-center">
        {/* Left Section */}
        <div className="hidden md:flex items-center gap-2">
          <SidebarTrigger className="cursor-pointer" />
          <Separator orientation="vertical" className="h-4" />
        </div>
        <div className="flex items-center space-x-4">
          <SheetMenu />
          <h1 className="hidden md:block font-bold ">{title}</h1>
        </div>

        {/* Right Section */}
        <div className="flex flex-1 justify-end items-center gap-4">
          <div className="md:block sm:min-w-[300px] max-w-full">
            <ActionSearchBar doctype="DocType" route="/portal/app" />
          </div>
          <ModeToggle />
          <NavUser />
        </div>
      </div>
    </header>
  );
}
