import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFrappeGetDoc, useFrappeCreateDoc } from 'frappe-react-sdk';
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import FieldRenderer from './FieldRenderer';
import { Separator } from '@/components/ui/separator';
import ChildTable from './ChildTable';
import toast from 'react-hot-toast';
import MenuActions from './MenuActions';

interface Field {
  fieldname: string;
  label: string;
  type: string;
  options?: string;
  mandatory?: boolean;
  readOnly?: boolean;
  display_field?: string;
  fields?: Field[]; // For child tables
}

interface Section {
  label?: string;
  columns: Field[][];
}

interface Tab {
  label: string;
  sections: Section[];
}

interface DynamicCreateProps {
  doctype: string;
  fields: Field[];
  title?: string;
  urlParamName?: string;
}

export default function DynamicCreate({ 
  doctype, 
  fields, 
  title,
  urlParamName = 'id' 
}: DynamicCreateProps) {
  const params = useParams();
  const docId = params[urlParamName];
  const navigate = useNavigate();
  const [isEdited, setIsEdited] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    const initialData: Record<string, any> = {};
    fields.forEach(field => {
      if (field.type === 'Table') {
        initialData[field.fieldname] = [];
      } else {
        initialData[field.fieldname] = '';
      }
    });
    return initialData;
  });
  const [activeTab, setActiveTab] = useState(0);

  const { data: doc, isLoading, error } = useFrappeGetDoc(
    doctype,
    docId as string
  );

  const { createDoc, loading: isCreating } = useFrappeCreateDoc();

  useEffect(() => {
    if (doc) {
      setFormData(doc);
    }
  }, [doc]);

  const handleInputChange = (fieldname: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldname]: value
    }));
    setIsEdited(true);
  };

  const handleChildTableChange = (fieldname: string, value: Record<string, any>[]) => {
    setFormData(prev => ({
      ...prev,
      [fieldname]: value
    }));
    setIsEdited(true);
  };

  const handleSave = async () => {
    try {
      const result = await createDoc(doctype, formData);
      setIsEdited(false);
      toast.success(`${doctype} created successfully`);
      navigate(`/portal/app/${doctype.toLowerCase().replace(/\s+/g, '-')}/view/${result.name}`);
    } catch (error) {
      console.error(`Error creating ${doctype}:`, error);
      toast.error(`Failed to create ${doctype}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const organizeFields = (fields: Field[]): Tab[] => {
    const tabs: Tab[] = [];
    let currentTabIndex = -1;
    let currentSectionIndex = 0;
    let currentColumnIndex = 0;

    fields.forEach((field) => {
      if (field.type === 'Tab Break') {
        currentTabIndex++;
        currentSectionIndex = 0;
        currentColumnIndex = 0;
        tabs[currentTabIndex] = {
          label: field.label || `Tab ${currentTabIndex + 1}`,
          sections: [{ columns: [[]] }]
        };
      } else {
        if (currentTabIndex === -1) {
          currentTabIndex = 0;
          tabs[currentTabIndex] = {
            label: 'Details',
            sections: [{ columns: [[]] }]
          };
        }

        if (field.type === 'Section Break') {
          currentSectionIndex++;
          currentColumnIndex = 0;
          tabs[currentTabIndex].sections[currentSectionIndex] = {
            label: field.label,
            columns: [[]]
          };
        } else if (field.type === 'Column Break') {
          currentColumnIndex++;
          if (!tabs[currentTabIndex].sections[currentSectionIndex].columns[currentColumnIndex]) {
            tabs[currentTabIndex].sections[currentSectionIndex].columns[currentColumnIndex] = [];
          }
        } else {
          if (!tabs[currentTabIndex].sections[currentSectionIndex].columns[currentColumnIndex]) {
            tabs[currentTabIndex].sections[currentSectionIndex].columns[currentColumnIndex] = [];
          }
          tabs[currentTabIndex].sections[currentSectionIndex].columns[currentColumnIndex].push(field);
        }
      }
    });

    return tabs;
  };

  const organizedFields = organizeFields(fields);

  if (activeTab < 0 || activeTab >= organizedFields.length) {
    console.error("Invalid activeTab index:", activeTab);
    return null; // or handle it as needed
  }

  const renderField = (field: Field) => {
    if (field.type === 'Table' && field.fields) {
      return (
        <ChildTable
          label={field.label}
          fieldname={field.fieldname}
          fields={field.fields}
          value={formData?.[field.fieldname] || []}
          onChange={(value) => handleChildTableChange(field.fieldname, value)}
        />
      );
    }
    
    return (
      <FieldRenderer
        field={field}
        value={formData[field.fieldname] || ''}
        onChange={(value) => handleInputChange(field.fieldname, value)}
      />
    );
  };

  if (isCreating) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    toast.error(`Error loading ${doctype}: ${error.message}`);
    return null;
  }

  return (
    <div className="container mx-auto pt-2 pb-8 px-2 sm:px-8 rounded-lg border border-dashed shadow-md min-h-[700px]"
          x-chunk="dashboard-02-chunk-1">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-2xl font-bold">{title || `New ${doctype}`}</h2>
        
        <div className="flex items-center gap-2">
          {isEdited && (
            <Button 
              onClick={handleSave}
              disabled={isCreating}
              size="sm"
              className="flex items-center gap-2"
            >
              {isCreating && <Loader2 className="h-4 w-4 animate-spin" />}
              Create
            </Button>
          )}
          <MenuActions 
            doctype={doctype} 
            isNewDoc={true}
          />
        </div>
      </div>
      <Separator className="mb-4"/>

      <div className="space-y-6">
        <div className="flex border-b">
          {organizedFields.map((tab, tabIndex) => (
            <button
              key={tabIndex}
              className={`px-4 py-2 border-b-2 ${
                activeTab === tabIndex
                  ? 'border-primary text-primary'
                  : 'border-transparent hover:border-gray-300'
              }`}
              onClick={() => setActiveTab(tabIndex)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {organizedFields[activeTab].sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="space-y-6">
            {section.label && (
              <h3 className="text-lg font-semibold border-b pb-2">
                {section.label}
              </h3>
            )}
            <div className={`grid grid-cols-1 ${
              section.columns.length === 1 ? '' :
              section.columns.length === 2 ? 'md:grid-cols-2' :
              section.columns.length === 3 ? 'md:grid-cols-3' :
              section.columns.length === 4 ? 'md:grid-cols-4' :
              'md:grid-cols-5'
            } gap-x-8 gap-y-8`}>
              {section.columns.map((column, columnIndex) => (
                <div 
                  key={columnIndex}
                  className="space-y-3 w-full"
                >
                  {column.map((field) => (
                    <div key={field.fieldname} className="w-full">
                      {renderField(field)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}