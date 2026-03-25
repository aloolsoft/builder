import React, { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useNavigate } from "react-router-dom";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Search } from "lucide-react";

interface DoctypeResult {
  name: string;
}

const DoctypeSearch: React.FC = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Debounce search input to reduce API calls
  const debouncedSearch = useDebouncedCallback((value) => {
    setSearchQuery(value);
  }, 300);

  // Fetching doctypes using Frappe SDK
  const { data: suggestions, isLoading } = useFrappeGetDocList("DocType", {
    fields: ["name"],
    filters: searchQuery
      ? [["name", "like", `%${searchQuery}%`],
      ["istable", "=", 0]]
      : [],
    limit: 10,
  });

  const handleSelect = (doctype: string) => {
    setOpen(false);
    const route = doctype.toLowerCase().replace(/\s+/g, "-");
    navigate(`/portal/app/${route}`);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search doctypes..."
            className="w-full pl-8"
            onClick={() => setOpen(true)}
            onChange={(e) => debouncedSearch(e.target.value)}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--trigger-width)] p-0">
        <Command>
          <CommandInput
            placeholder="Search doctypes..."
            value={searchQuery}
            onValueChange={(value) => debouncedSearch(value)}
          />
          <CommandList>
            <CommandEmpty>{isLoading ? "Searching..." : "No doctypes found."}</CommandEmpty>
            <CommandGroup heading="Suggestions">
              {suggestions?.map((doctype) => (
                <CommandItem key={doctype.name} onSelect={() => handleSelect(doctype.name)}>
                  {doctype.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default DoctypeSearch;
