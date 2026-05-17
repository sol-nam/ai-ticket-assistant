export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          AI Ticket Assistant
        </h1>

        <textarea
          className="w-full h-64 p-4 border rounded-lg"
          placeholder="Paste your ticket or testing notes here..."
        />

        <button className="mt-4 px-6 py-3 bg-black text-white rounded-lg">
          Analyze
        </button>
      </div>
    </main>
  );
}