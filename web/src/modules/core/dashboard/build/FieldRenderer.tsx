import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import FileUpload from './FileUpload';
import LinkField from './LinkField';
import { X } from 'lucide-react';
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from './DatePicker';


interface Field {
  label: string;
  fieldname: string;
  type: string;
  options?: string;
  mandatory?: boolean;
  readOnly?: boolean;
  default?: string;
  display_field?: string;
  dependsOn?: string;
  hidden?: boolean;
  in_list_view?: boolean;
}

interface FieldRendererProps {
  field: Field;
  value: string;
  onChange: (value: string) => void;
}

const FieldRenderer: React.FC<FieldRendererProps> = ({ field, value, onChange }) => {
  if (field.hidden || (field.dependsOn && !eval(field.dependsOn))) {
    return null;
  }
  

  const renderAttachField = () => {
    const isImage = field.type === 'Attach Image';

    if (value) {
      return (
        <div className="flex items-start gap-4">
          {isImage && (
            <img 
              src={value} 
              alt={field.label} 
              className="h-24 w-24 object-cover rounded-lg border"
            />
          )}
          <div className="flex flex-col gap-2">
            <div className="text-sm text-muted-foreground break-all">
              {value.split('/').pop()} {/* Display just the filename */}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(value, '_blank')}
              >
                View
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onChange('')}
                className="text-destructive"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <FileUpload
        fieldname={field.fieldname}
        onFileUpload={onChange}
        accept={isImage ? "image/*" : undefined}
      />
    );
  };

  const renderField = () => {
    switch (field.type) {
      case 'Text':
      case 'Small Text':
      case 'Long Text':
        return (
          <Textarea
             value={value || field.default ||''}
            onChange={(e) => onChange(e.target.value)}
            readOnly={field.readOnly}
            className='bg-accent'
            placeholder={`Enter ${field.label.toLowerCase()}...`}
          />
        );
        case 'Check':
      return (
       
        <Checkbox
        checked={value === '1' || value === 'true'} 
        onCheckedChange={(checked) => onChange(checked ? '1' : '0')}
        disabled={field.readOnly}
        className=" p-1 ml-2  left-0 "
         
        />
      
      );
 
      case 'Date':
      return (
        <div>
          {/* {field.label} */}
          <DatePicker />
        </div>
 
      );
    case 'Float':
    case 'Currency':
      return (
        <Input
          type="number"
          step="0.01"
           value={value || field.default ||''}
          onChange={(e) => onChange(e.target.value)}
          readOnly={field.readOnly}
           className='bg-accent'
          placeholder={field.type === 'Currency' ? 'Enter amount...' : 'Enter number...'}
        />
      );
    case 'Int':
      return (
        <Input
          type="number"
          step="1"
           value={value || field.default ||''}
          onChange={(e) => onChange(e.target.value)}
          readOnly={field.readOnly}
           className='bg-accent'
          placeholder="Enter whole number..."
        />
      );

      case 'Link':
        return (
          <LinkField
            fieldname={field.fieldname}
            label={field.label}
            doctype={field.options || ''}
             value={value || field.default ||''}
            onChange={onChange}
            displayField={field.display_field}
           
            
          />
        );
        case 'Section Break':
          return (
            <div className="border-t border-gray-200 mt-8 mb-6 w-full col-span-full">
              {field.label && <h3 className="text-xl font-semibold mt-6 mb-4">{field.label}</h3>}
            </div>
          );
    
        case 'Column Break':
          return <div className="col-span-1" />;
    
        case 'Table Break':
          return <div className="break-before-page" />;
      case 'Attach':
      case 'Attach Image':
        return renderAttachField();
      case 'Select':
        const options = field.options?.split('\n') || [];
        return (
          <Select
            value={value || field.default ||''}
            onValueChange={onChange}
            disabled={field.readOnly}
          >
            <SelectTrigger className="bg-accent">
              <SelectValue placeholder={`Select ${field.label.toLowerCase()}...`} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem 
                  key={option} 
                  value={option}
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

        
      default:
        return (
          <Input
            type="text"
             value={value || field.default ||''}
            onChange={(e) => onChange(e.target.value)}
            readOnly={field.readOnly}
            className='bg-accent'
            placeholder={`Enter ${field.label.toLowerCase()}...`}
          />
        );
        
    }
  };

//   if (field.type === 'Column Break' || field.type === 'Section Break') {
//     return null;
//   }

return (
  <div className="space-y-2">
    {field.type !== "Link" && field.label && (
      <Label htmlFor={field.fieldname}>
        {field.label}
        {field.mandatory ? <span className="text-red-500 ml-1">*</span> : ""}
      </Label>
    )}
    {renderField()}
  </div>
);

};

export default FieldRenderer;