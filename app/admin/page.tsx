import { prisma } from '@/lib/prisma';
import { Users, Calendar, DollarSign, Clock } from 'lucide-react';

async function getStats() {
    const appointmentCount = await prisma.appointment.count();
    const staffCount = await prisma.staff.count();
    const serviceCount = await prisma.service.count();

    // Calculate revenue (mock logic for now, summing up appointment service prices)
    // Real app would need joins.
    // We'll just show mock revenue for MVP or 0 if empty.
    const revenue = 0;

    return { appointmentCount, staffCount, serviceCount, revenue };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-light text-neutral-800">Panel de Control</h2>
                <p className="text-neutral-500">Bienvenido a PeluquerIA</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<Calendar />} label="Citas Totales" value={stats.appointmentCount} />
                <StatCard icon={<Users />} label="Staff Activo" value={stats.staffCount} />
                <StatCard icon={<Clock />} label="Servicios" value={stats.serviceCount} />
                <StatCard icon={<DollarSign />} label="Ingresos (Est.)" value={`$${stats.revenue}`} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                    <h3 className="text-lg font-medium mb-4">Próximas Citas</h3>
                    <div className="text-neutral-500 text-sm">No hay citas recientes.</div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
                    <h3 className="text-lg font-medium mb-4">Rendimiento Semanal</h3>
                    <div className="h-40 bg-neutral-50 rounded-xl flex items-center justify-center text-neutral-400">
                        [Gráfico Placeholder]
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-4 transition-transform hover:-translate-y-1">
            <div className="p-3 bg-neutral-50 rounded-xl text-neutral-600">
                {icon}
            </div>
            <div>
                <p className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">{label}</p>
                <p className="text-2xl font-medium text-neutral-900">{value}</p>
            </div>
        </div>
    )
}
