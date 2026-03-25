import React, { useState, useContext } from 'react';
import { useFrappeGetCall, FrappeContext, type FrappeConfig, type FrappeError  } from "frappe-react-sdk";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface Field {
  fieldname: string;
  label: string;
  fieldtype: string;
  in_list_view: number;
  reqd: number;
  options?: string;
  default?: string;
  hidden: number;
  read_only: number;
  depends_on?: string;
}

const DoctypeFields: React.FC = () => {
    const { call } = useContext(FrappeContext) as FrappeConfig;
  const { data, error, isLoading } = useFrappeGetCall<{ doctype: string; fields: Field[] }>(
    "taywaan.taywaan.api.get_doctype_fields",
    { doctype: "Product" },
    { lazy: false }
  );

  const renderField = (field: Field) => {
    switch (field.fieldtype) {
      case 'Text':
      case 'Small Text':
      case 'Long Text':
        return (
          <Textarea
            value={field.default || ''}
            onChange={(e) => {}}
            readOnly={field.read_only === 1}
          />
        );
      case 'Check':
        return (
          <Input
            type="checkbox"
            checked={field.default === '1' || field.default === 'true'}
            onChange={(e) => {}}
            readOnly={field.read_only === 1}
          />
        );
      case 'Float':
      case 'Currency':
        return (
          <Input
            type="number"
            step="0.01"
            value={field.default || ''}
            onChange={(e) => {}}
            readOnly={field.read_only === 1}
          />
        );
      case 'Int':
        return (
          <Input
            type="number"
            step="1"
            value={field.default || ''}
            onChange={(e) => {}}
            readOnly={field.read_only === 1}
          />
        );
      default:
        return (
          <Input
            type="text"
            value={field.default || ''}
            onChange={(e) => {}}
            readOnly={field.read_only === 1}
          />
        );
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-xl font-bold">Product Category Fields</h1>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center">
          <Loader2 className="animate-spin text-primary" />
        </div>
      )}

      {/* Error State */}
      {error && <p className="text-red-500">Error: {error.message}</p>}

      {/* Fields Display */}
      {data && (
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">Fields of {data.doctype}</h2>
            <ul className="mt-2 space-y-2">
              {data.fields.map((field) => (
                <li key={field.fieldname} className="p-2 border rounded-md">
                  <strong>{field.label}</strong> ({field.fieldtype})
                  {field.reqd ? <span className="ml-2 text-red-500">*Required</span> : null}
                  {field.hidden ? <span className="ml-2 text-gray-500">[Hidden]</span> : null}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DoctypeFields;
