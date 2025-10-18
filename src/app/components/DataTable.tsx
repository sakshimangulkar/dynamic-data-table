"use client";

import React, { ChangeEvent } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/redux/store";
import { setSearchQuery } from "@/redux/tableSlice";
import type { TableRow } from "@/redux/tableSlice";

const DataTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { rows, visibleColumns, searchQuery } = useSelector(
    (state: RootState) => state.table
  );

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const filteredRows = rows.filter((row: TableRow) =>
    Object.values(row)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={handleSearch}
        className="border px-3 py-2 rounded-md mb-4 w-full"
      />

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr>
            {visibleColumns.map((col: string) => (
              <th key={col} className="border border-gray-400 px-4 py-2 bg-gray-100">
                {col.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row: TableRow, index: number) => (
            <tr key={index}>
              {visibleColumns.map((col: string) => (
                <td key={col} className="border border-gray-400 px-4 py-2 text-center">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
