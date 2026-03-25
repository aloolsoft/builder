import { useEffect, useState } from 'react';
import { useFrappeGetDocList, useFrappeGetDocCount } from 'frappe-react-sdk';
import { useNavigate } from 'react-router-dom';
import {Table,TableBody,TableCell,TableHead,TableHeader,TableRow,} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Loader2,
  Plus,
  RotateCw
} from "lucide-react";
import { cn } from "@/lib/utils";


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

interface DynamicTableProps {
  doctype: string;
  columns: ColumnDef[];
  filters?: Filter[];
  itemsPerPage?: number;
  addNewPath?: string;
  viewPath?: string;
  fields?: string[];
}

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default function DynamicTable({
  doctype,
  columns,
  filters = [],
  itemsPerPage = 20,
  addNewPath,
  viewPath = 'view',
  fields = ['name'],
}: DynamicTableProps) {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [filterValues, setFilterValues] = useState<Record<string, string>>(
    Object.fromEntries(filters.map(f => [f.field, '']))
  );

  const debouncedFilters = useDebouncedValue(filterValues, 300);

  const { data: items, isLoading: isLoadingItems, error, mutate: refreshItems } = useFrappeGetDocList(doctype, {
    fields: fields,
    filters: Object.entries(debouncedFilters).map(([field, value]) => 
      [field, 'like', `%${value}%`]
    ),
    limit: itemsPerPage,
    limit_start: (currentPage - 1) * itemsPerPage,
  });

  const { data: totalCount = 0, isLoading: isLoadingCount } = useFrappeGetDocCount(doctype);

  const isLoading = isLoadingItems || isLoadingCount;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const toggleRow = (name: string) => {
    setSelectedRows(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name)
        : [...prev, name]
    );
  };

  const toggleAll = () => {
    if (items) {
      setSelectedRows(
        selectedRows.length === items.length
          ? []
          : items.map(item => item.name)
      );
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSelectedRows([]);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 p-4">
        Error loading {doctype}: {error.message}
      </div>
    );
  }

  return (
    <div className="container space-y-4 mx-auto pt-2 pb-8 px-2 sm:px-8 rounded-lg border border-dashed shadow-md min-h-[700px]"
          x-chunk="dashboard-02-chunk-1">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
        <div className="flex flex-wrap gap-2 sm:gap-4">
          {filters.map((filter) => (
            <Input
              key={filter.field}
              value={filterValues[filter.field]}
              onChange={(e) => setFilterValues(prev => ({
                ...prev,
                [filter.field]: e.target.value
              }))}
              placeholder={filter.placeholder}
              className="w-full sm:w-[200px]"
            />
          ))}
        </div>
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refreshItems()}
            className="h-10 w-10"
          >
            <RotateCw className="h-4 w-4" />
          </Button>
          {addNewPath && (
            <Button 
              onClick={() => navigate(addNewPath)}
              className="flex items-center gap-2"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add</span> {doctype}
            </Button>
          )}
        </div>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader className="bg-accent">
            <TableRow>
              <TableHead className="w-12 sticky left-0 bg-accent">
                <Checkbox
                  checked={items?.length ? selectedRows.length === items.length : false}
                  onCheckedChange={toggleAll}
                  aria-label="Select all"
                />
              </TableHead>
              
              {columns.map((column, index) => (
                <TableHead 
                  key={column.accessorKey} 
                  className={cn(
                    column.className,
                    index === 0 ? "sticky left-12 bg-accent" : ""
                  )}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {items?.map((item) => (
              <TableRow 
                key={item.name}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => navigate(`${viewPath}/${item.name}`)}
              >
                <TableCell className="w-12 sticky left-0 bg-background">
                  <Checkbox
                    checked={selectedRows.includes(item.name)}
                    onCheckedChange={() => toggleRow(item.name)}
                    aria-label={`Select ${item.name}`}
                    onClick={(e) => e.stopPropagation()}
                  />
                </TableCell>
                {columns.map((column, index) => (
                  <TableCell 
                    key={column.accessorKey} 
                    className={cn(
                      column.className,
                      index === 0 ? "sticky left-12 bg-background" : ""
                    )}
                  >
                    {column.cell 
                      ? column.cell(item[column.accessorKey])
                      : item[column.accessorKey]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div className="text-sm text-muted-foreground order-2 sm:order-1">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount} entries
        </div>
        <div className="flex items-center justify-center gap-2 order-1 sm:order-2">
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
