// frontend/app/dashboard/layout.tsx
// Dashboard layout component

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {children}
    </main>
  );
}