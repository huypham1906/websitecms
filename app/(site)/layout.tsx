import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website CMS',
  description: 'E-commerce website powered by Next.js and Supabase',
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Website CMS</h1>
        </nav>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-gray-600 text-center">© 2024 Website CMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
