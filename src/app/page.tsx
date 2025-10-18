import DataTable from "./components/DataTable";

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Dynamic Data Table</h1>
      <DataTable />
    </main>
  );
}
