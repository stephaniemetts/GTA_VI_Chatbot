// import { Documents } from './Documents'
// import { Chat } from './components/Chat'


export default function App() {
  return (
    <div className="min-h-screen bg-page text-ink items-center ">
      <div className="mx-left max-w-2xl h-screen p-3 items-center">

      <main className="grid gap-1 md:grid-cols-1">

          
      <section className="flex  flex-col gap-3 rounded-xl border-4 bg-card p-4 Semi-transparent border-[#C9349B] disabled:opacity-50">
        <h2 className="font-semibold" style={{ color: "#3B146B",  fontSize: "3rem", fontWeight: "bold", textAlign: "center" }}>GTA VI CHATBOT</h2>
        <div className="flex min-h-[500px] flex-col gap-2">
       
        </div>
        <form className="flex gap-1" >
          <input    type="text" 
            placeholder="Type your question" 
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-[#FFB458]"      
          />
          <div className="rounded-lg px-6 py-3 font-semibold text-white whitespace-nowrap transition-transform active:scale-95">
          <button type="submit" className="rounded-lg px-4 py-3 text-white " style={{ backgroundColor: "#F87572" }} >
            ASK
          </button>
          </div>
        </form>
      </section>
      </main>
      </div>
    </div>
  )
}
