import type { ReactNode } from "react";
import "./index.css";

export interface Column<T> {
  field: keyof T | string;
  header?: string;
  body?: (row: T) => ReactNode;
}

interface GridProps<T> {
  data: T[];
  columns: Column<T>[];
}

export default function Grid<T>(props: GridProps<T>) {
  return (
    <table className="app-grid">
      <thead>
        <tr>
          {props.columns.map((column) => (
            <th key={String(column.field)}>{column.header}</th>
          ))}
        </tr>
      </thead>
      
      <tbody>
        {props.data.map((item, rowIndex) => (
          <tr key={rowIndex}>
            {props.columns.map((column) => (
              <td key={`${String(column.field)}-${rowIndex}`}>
                {column.body ? column.body(item) : String(item[column.field as keyof T] ?? "")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}