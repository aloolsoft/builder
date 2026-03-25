import React from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, X } from 'lucide-react';
import FieldRenderer from './FieldRenderer';

interface Field {
  fieldname: string;
  label: string;
  type: string;
  options?: string;
  mandatory?: boolean;
  readOnly?: boolean;
  display_field?: string;
  in_list_view?: boolean;
}

interface ChildTableProps {
  label: string;
  fieldname: string;
  fields: Field[];
  value: Record<string, any>[];
  onChange: (value: Record<string, any>[]) => void;
}

export default function ChildTable({
  label,
  fieldname,
  fields,
  value = [],
  onChange,
}: ChildTableProps) {
  const handleAddRow = () => {
    const newRow = fields.reduce((acc, field) => {
      acc[field.fieldname] = '';
      return acc;
    }, {} as Record<string, any>);
    
    onChange([...value, newRow]);
  };

  const handleRemoveRow = (index: number) => {
    const newValue = value.filter((_, i) => i !== index);
    onChange(newValue);
  };

  const handleFieldChange = (rowIndex: number, fieldname: string, fieldValue: string) => {
    const newValue = value.map((row, i) => {
      if (i === rowIndex) {
        return { ...row, [fieldname]: fieldValue };
      }
      return row;
    });
    onChange(newValue);
  };

  // Filter fields to only include those with in_list_view set to true
  const visibleFields = fields.filter(field => field.in_list_view);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">{label}</h3>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {visibleFields.map((field) => (
                <TableHead key={field.fieldname}>
                  {field.label}
                  {field.mandatory ? <span className="text-red-500 ml-1">*</span> : ""}
                </TableHead>
              ))}
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {value.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {visibleFields.map((field) => (
                  <TableCell key={field.fieldname} className="p-2">
                    <FieldRenderer
                      field={{
                        ...field,
                        label: '', // Remove label as it's in the header
                      }}
                      value={row[field.fieldname] || ''}
                      onChange={(value) => handleFieldChange(rowIndex, field.fieldname, value)}
                    />
                  </TableCell>
                ))}
                <TableCell className="w-[50px]">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveRow(rowIndex)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleAddRow}
      >
        <Plus className="h-4 w-4 mr-2 text-primary" />
        Add Row
      </Button>
    </div>
  );
}
