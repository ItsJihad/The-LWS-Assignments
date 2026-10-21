import PageHeader from "./PageHeader";
import ReadingSummary from "./ReadingSummary";
import Shelfiteam from "./ShelfItem";

function TheShelf({ setShelf, summary, setSummary }) {
  return (
    <>
      <PageHeader
        class="bg-gradient-to-b from-[#111111] to-[#0A0A0A] border-b border-neutral-800 py-8 sm:py-10"
        setShelf={setShelf}
      />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full">
        <ReadingSummary summary={summary} />
        <Shelfiteam {...{ setSummary }} />
      </main>
    </>
  );
}

export default TheShelf;
