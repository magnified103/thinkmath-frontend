import React from "react";
import { twMerge } from "tailwind-merge";
import { ImTexRender } from "../Question";

type TableProps = {
  data: any[];
  className?: string;
};

export function Table({ data, className }: TableProps) {
  return (
    <div
      className={twMerge(
        "overflow-x-auto rounded-2xl border border-gray-200",
        className
      )}
    >
      <table className="w-full overflow-x-auto bg-white">
        <thead className="bg-amberGold">
          <tr>
            {Object.keys(data[0]).map((key, index) => (
              <th
                key={key}
                className={`px-6 py-3 text-left font-semibold text-gray-700 ${
                  index > 0 && "border-l border-gray-400"
                }`}
              >
                {key.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const rowKey = row.id ?? `row-${rowIndex}`;
            const keys = Object.keys(row);
            return (
              <tr
                key={rowKey}
                className="border-gray-200 hover:bg-gray-50"
                style={{
                  backgroundColor: rowIndex & 1 ? "#EDEDED" : "#FFFFFF",
                }}
              >
                {Object.values(row).map((value, colIndex) => (
                  <td
                    key={`${rowKey}-${keys[colIndex]}`}
                    className={`px-6 py-3 text-gray-600 ${
                      colIndex > 0 && "border-l border-gray-400"
                    }`}
                  >
                    {typeof value === "string"
                      ? (
                          <ImTexRender content={value} images={new Map()} />
                        )
                      : (
                          (value as React.ReactNode)
                        )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
