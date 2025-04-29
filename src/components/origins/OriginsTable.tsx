
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { Origin } from "@/types/origin";
import { ColumnDef } from "@tanstack/react-table";

interface OriginsTableProps {
  data: Origin[];
  onEdit: (origin: Origin) => void;
  onDelete: (origin: Origin) => void;
}

export function OriginsTable({ data, onEdit, onDelete }: OriginsTableProps) {
  const columns: ColumnDef<Origin>[] = [
    {
      accessorKey: "supplier",
      header: "Fornecedor",
    },
    {
      accessorKey: "country",
      header: "País",
    },
    {
      accessorKey: "local",
      header: "Local",
    },
    {
      accessorKey: "boarding",
      header: "Embarque",
    },
    {
      accessorKey: "incoterm",
      header: "Incoterm",
    },
    {
      accessorKey: "currency",
      header: "Moeda",
    },
    {
      accessorKey: "destination",
      header: "Destino",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const origin = row.original;
        
        return (
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onEdit(origin)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onDelete(origin)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <DataTable 
      columns={columns} 
      data={data} 
      searchKey="supplier"
      searchPlaceholder="Buscar origens..."
    />
  );
}
