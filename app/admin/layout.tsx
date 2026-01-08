import { logoutAction } from '@/actions/auth';
import Link from 'next/link';
import { LayoutDashboard, Calendar, Scissors, Users, LogOut } from 'lucide-react';
import { getSession } from '@/lib/auth'; // Import helper to verify session

// This is a Server Component layout
export default async function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // Optional: Verify session to update UI (Middleware protects the route, but this context is useful)
    const session = await getSession();

    return (
        <div className="min-h-screen bg-neutral-50 flex font-sans text-neutral-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-neutral-100 flex-shrink-0 fixed h-full z-10 hidden md:flex flex-col">
                <div className="p-8">
                    <h1 className="text-xl font-light tracking-wide">PELUQUER<span className="font-bold">IA</span></h1>
                    <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-widest">Admin Portal</p>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-900 bg-neutral-50 rounded-xl">
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link href="/admin/calendar" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-colors">
                        <Calendar size={18} /> Calendario
                    </Link>
                    <Link href="/admin/services" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-colors">
                        <Scissors size={18} /> Servicios
                    </Link>
                    <Link href="/admin/staff" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-colors">
                        <Users size={18} /> Equipo
                    </Link>
                </nav>

                <div className="p-4 border-t border-neutral-100">
                    <div className="flex items-center gap-3 px-4 py-3">
                        <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-bold">
                            A
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium">Admin</p>
                            <p className="text-xs text-neutral-400">Superuser</p>
                        </div>
                        <form action={logoutAction}>
                            <button className="text-neutral-400 hover:text-red-500 transition-colors" title="Cerrar Sessión">
                                <LogOut size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
