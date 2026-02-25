"use client";
import { useTransition } from "react";
import { Example } from "./generated/prisma/browser";


export default function ExampleTable({
  data,
  onClientCreate,
  onBrowserCreate,
}: {
  data: Example[];
  onClientCreate: () => void;
  onBrowserCreate: () => void;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={async () => await startTransition(onClientCreate)}
        className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 mb-8"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create Client Record"}
      </button>
      <button
        onClick={async () => await startTransition(onBrowserCreate)}
        className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600 mb-8"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create Browser Record"}
      </button>
      <table className="min-w-150 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-md">
        <thead>
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Created At</th>
            <th className="border px-4 py-2">JSON</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-4">
                No records found.
              </td>
            </tr>
          ) : (
            data.map((record) => (
              <tr key={record.id}>
                <td className="border px-4 py-2">{record.id}</td>
                <td className="border px-4 py-2">{record.name}</td>
                <td className="border px-4 py-2">
                  {record.createdAt.toLocaleString()}
                </td>
                <td className="border px-4 py-2">
                  {typeof record.json === "object" && record.json !== null
                    ? JSON.stringify(record.json)
                    : String(record.json)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
