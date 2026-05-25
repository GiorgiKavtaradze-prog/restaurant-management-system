import { SidebarTrigger } from "@/components/ui/sidebar";
import type { Route } from "./+types/Dashboard";
import { Button } from "@/components/ui/button";
import Items from "@/components/global/Items";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "All Menu Items" },
    { name: "description", content: "Welcome to the Menu Items page!" },
  ];
}

const AllItems = () => {
  return (
    <div>
      <header className="border-b sticky w-full top-0 z-10 bg-card/80">
        <div className="px-4 py-2 flex items-center justify-between">
          <div className="flex gap-2">
            <SidebarTrigger className="-ml-1" />
            <h1 className="text-2xl font-bold text-foreground">
              All Menu Items
            </h1>
          </div>
          <div className="flex gap-2 items-center">
            <Button className="p-5">Generate Menu with AI</Button>
          </div>
        </div>
      </header>
      <Items />
    </div>
  );
};

export default AllItems;
