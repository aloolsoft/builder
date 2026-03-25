import React, { useState } from 'react';
import { useFrappeGetDocList } from 'frappe-react-sdk';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

interface LinkFieldProps {
  fieldname: string;
  label: string;
  doctype: string;
  value: string;
  onChange: (value: string) => void;
  displayField?: string; // Field to display in the dropdown (e.g., 'store_name' for Store)
}

const LinkField: React.FC<LinkFieldProps> = ({
  fieldname,
  label,
  doctype,
  value,
  onChange,
  displayField,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const fields = ['name'];
  if (displayField) {
    fields.push(displayField);
  }

  const { data: linkedRecords, isLoading } = useFrappeGetDocList(doctype, {
    fields,
    filters: searchTerm 
      ? [
          ['or', [
            ['name', 'like', `%${searchTerm}%`],
            ...(displayField ? [[displayField, 'like', `%${searchTerm}%`]] : [])
          ]]
        ]
      : [],
    // limit: 200,
  });

  const selectedRecord = linkedRecords?.find(record => record.name === value);
  const getDisplayValue = (record: any) => {
    if (!record) return '';
    if (displayField && record[displayField]) {
      return `${record[displayField]} (${record.name})`;
    }
    return record.name;
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={fieldname}>{label}</Label>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={isOpen}
            className="w-full justify-between bg-accent"
          >
            {selectedRecord ? getDisplayValue(selectedRecord) : `Select ${label}`}
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
          <div className="p-2">
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-2"
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto">
            {isLoading ? (
              <DropdownMenuItem disabled>Loading...</DropdownMenuItem>
            ) : linkedRecords?.length === 0 ? (
              <DropdownMenuItem disabled>No results found</DropdownMenuItem>
            ) : (
              linkedRecords?.map((record) => (
                <DropdownMenuItem
                  key={record.name}
                  onSelect={() => {
                    onChange(record.name);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                >
                  {getDisplayValue(record)}
                </DropdownMenuItem>
              ))
            )}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default LinkField;