import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from '@tanstack/react-table';
import type { Grocery } from '../type/index';

interface GroceryListProps {
  groceries: Grocery[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const GroceryList: React.FC<GroceryListProps> = ({ groceries, onEdit, onDelete }) => {
  const columns: ColumnDef<Grocery>[] = [
    { header: 'Name', accessorKey: 'name' },
    { header: 'Quantity', accessorKey: 'quantity' },
    { header: 'Category', accessorKey: 'category' },
    {
      header: 'Actions',
      cell: ({ row }) => (
        <div className="space-x-2 text-center">
          <button
            onClick={() => onEdit(row.original.id)}
            className="text-blue-600 underline cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(row.original.id)}
            className="text-red-600 underline cursor-pointer"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: groceries,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto mt-4 px-4">
      <table className="min-w-full border border-gray-300 cursor-pointer">
        <thead className="bg-gray-100">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="border px-4 py-2 text-left">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-200">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border px-4 py-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
          {groceries.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center py-4">
                No groceries found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GroceryList;
