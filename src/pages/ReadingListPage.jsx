import ToastContainer from '../ShelfComponents/ToastContainer';
import Header from '../ShelfComponents/Header';
import PageHeader from '../ShelfComponents/PageHeader';
import ReadingSummary from '../ShelfComponents/ReadingSummary';
import ShelfList from '../ShelfComponents/ShelfList';
import Footer from '../ShelfComponents/Footer';

export default function ReadingListPage() {
  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-[#0077BC] selection:text-white bg-[#0A0A0A] text-[#F3F4F6] overflow-x-hidden">
      {/* Toast Notification Container */}
      <ToastContainer />

      {/* Header / Navigation Bar */}
      <Header />

      {/* Page Header */}
      <PageHeader />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full">
        {/* Reading Summary Section */}
        <ReadingSummary />

        {/* Shelf Items Section */}
        <ShelfList />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
