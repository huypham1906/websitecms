import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Panel - Website CMS',
  description: 'Admin dashboard for Website CMS',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-gray-900 text-white">
        <div className="p-6">
          <h2 className="text-xl font-bold">Admin Panel</h2>
        </div>
        <nav className="px-4 py-8">
          <ul className="space-y-4">
            <li>
              <a href="/admin" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
                Dashboard
              </a>
            </li>
            <li>
              <a href="/admin/products" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
                Products
              </a>
            </li>
            <li>
              <a href="/admin/orders" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
                Orders
              </a>
            </li>
            <li>
              <a href="/admin/categories" className="block px-4 py-2 rounded hover:bg-gray-800 transition">
                Categories
              </a>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
