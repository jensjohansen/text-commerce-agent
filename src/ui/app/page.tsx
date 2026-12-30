// Next.js chat UI entry point
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gray-900 text-white p-4 shadow">
        <h1 className="text-xl font-semibold">TextCommerce Chat</h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chat-messages">
        <div className="bg-white rounded-lg p-4 shadow max-w-2xl mx-auto">
          <p className="text-gray-700">Welcome! I can help you search for products, add items to cart, or check order status.</p>
          <p className="text-gray-500 text-sm mt-2">Try: "search headphones" or "buy keyboard"</p>
        </div>
      </div>
      <div className="bg-white p-4 border-t max-w-2xl mx-auto w-full">
        <form id="chat-form" className="flex gap-2">
          <input
            type="text"
            id="chat-input"
            placeholder="Type a message..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
