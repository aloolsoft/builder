import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFrappeGetCall } from "frappe-react-sdk";
import DynamicFormView from "../build/DynamicFormView";

// Helper function to convert kebab-case to Title Case
const toTitleCase = (str: string) =>
  str
    .split("-") // Split at dashes
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(" "); // Join back with spaces

const FormView: React.FC = () => {
  const { doctype: rawDoctype } = useParams<{ doctype: string }>();
  const doctype = rawDoctype ? toTitleCase(rawDoctype) : "";

  const [fields, setFields] = useState<any[]>([]);
  const [childFields, setChildFields] = useState<Record<string, any[]>>({});

  const { data, error, loading } = useFrappeGetCall(
    "builder.builder.api.get_doctype_fields",
    { doctype },
    { refresh: true }
  );

  useEffect(() => {
    if (data?.message?.fields) {
      const tableFields = data.message.fields.filter(
        (field: any) => field.fieldtype === "Table" && field.options
      );

      setFields(
        data.message.fields.map((field: any) => ({
          fieldname: field.fieldname,
          label: field.label || "",
          type: field.fieldtype,
          hidden: field.hidden,
          readOnly: field.read_only || false,
          mandatory: field.reqd,
          options: field.options,
          
          ...(field.fieldtype === "Table" ? { fields: [] } : {})
        }))
      );

      tableFields.forEach(async (tableField: any) => {
        const response = await fetch(
          `/api/method/builder.builder.api.get_doctype_fields?doctype=${tableField.options}`
        );
        const childData = await response.json();

        if (childData?.message?.fields) {
          setChildFields(prev => ({
            ...prev,
            [tableField.fieldname]: childData.message.fields.map(
              (childField: any) => ({
                fieldname: childField.fieldname,
                label: childField.label || "",
                type: childField.fieldtype,
                options: childField.options,
                in_list_view: childField.in_list_view,
               
                
              })
            )
          }));
        }
      });
    }
  }, [data]);

  const processedFields = fields.map(field => ({
    ...field,
    fields: field.type === "Table" ? childFields[field.fieldname] || [] : undefined
  }));

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <DynamicFormView
      doctype={doctype}
      fields={processedFields}
      title=""
      urlParamName="docId"
    />
  );
};

export default FormView;
