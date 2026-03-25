import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFrappeGetCall, useFrappeGetDocList, useFrappeGetDocCount } from "frappe-react-sdk";
import DynamicTable from "../build/DynamicTable";
// import { type ColumnDef, type Filter } from "../build/DynamicTable";

interface Field {
  fieldname: string;
  label: string;
  fieldtype: string;
  in_list_view: boolean;
  in_standard_filter: boolean;
}
interface ColumnDef {
  header: string;
  accessorKey: string;
  cell?: (value: any) => React.ReactNode;
  className?: string;
}

interface Filter {
  field: string;
  placeholder: string;
}


// Convert kebab-case to Title Case (e.g., "product-category" → "Product Category")
const toTitleCase = (str: string) =>
    str
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

const ListView: React.FC = () => {
const { doctype: rawDoctype } = useParams<{ doctype: string }>(); // Get Doctype from URL
  const doctype = rawDoctype ? toTitleCase(rawDoctype) : ""; // Convert route param

  const [columns, setColumns] = useState<ColumnDef[]>([]);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [fields, setFields] = useState<string[]>([]);

  const NameField = [{ header: "Name", accessorKey: "name" }];
  const NameFilter = [{ field: "name", placeholder: "Filter by name..." }];

  // Fetch fields for the doctype using frappe-react-sdk
  const { data, error, isLoading } = useFrappeGetCall<{
    message: { fields: Field[] }}>("builder.builder.api.get_doctype_fields", { doctype });

  useEffect(() => {
    if (data?.message?.fields) {
      const listViewFields = data.message.fields.filter(field => field.in_list_view);
      const standardFilterFields = data.message.fields.filter(field => field.in_standard_filter);

      setColumns(
        listViewFields.map(field => ({
          header: field.label || field.fieldname,
          accessorKey: field.fieldname,
          className: field.fieldtype === "Currency" || field.fieldtype === "Int" ? "text-right" : "",
        }))
      );

      setFilters(
        standardFilterFields.map(field => ({
          field: field.fieldname,
          placeholder: `Filter by ${field.label || field.fieldname}...`,
        }))
      );

      setFields(listViewFields.map(field => field.fieldname));
    }
  }, [data]);

  // Fetch records for the doctype
  const { data: items, loading: isLoadingItems, error: errorItems } = useFrappeGetDocList(doctype, {
    fields: fields,
    // limit_page_length: 20,
  });

  // Fetch total count of records for the doctype
  const { data: totalCountData, isLoading: isLoadingCount } = useFrappeGetDocCount(doctype);

  if (isLoading || isLoadingItems || isLoadingCount) return <p></p>;
  if (error || errorItems) return <p className="text-red-500">Error: {error?.message || errorItems?.message}</p>;

  return (
    <DynamicTable
      doctype={doctype}
      columns={[...NameField, ...columns]}
      filters={[...NameFilter, ...filters]}
      itemsPerPage={20}
      addNewPath={`new`}
    //   addNewPath={`${doctype.toLowerCase().replace(/\s+/g, '-')}/new`}

    //   addNewPath={doctype.toLowerCase().replace(/\s+/g, '-')}
      fields={['name', ...fields]}
      data={items} 
      totalRecords={totalCountData?.message || 0}
    />
  );
};

export default ListView;
