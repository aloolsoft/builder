import * as React from "react";
import { Link } from "react-router-dom";
import { MenuIcon, PanelsTopLeft, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NavMain } from "./NavMain";
import {
  Sheet,
  SheetHeader,
  SheetContent,
  SheetTrigger,
  SheetTitle
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export function SheetMenu() {
  const [open, setOpen] = React.useState(false)

  const handleItemClick = (title: string) => {
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="lg:hidden md:hidden" asChild>
        <Button className="h-8" variant="outline" size="icon">
          <MenuIcon size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:w-72 px-3 h-full flex flex-col" side="left">
       
            <Separator/>
            <NavMain onItemClick={handleItemClick} />
      </SheetContent>
    </Sheet>
  );
}
