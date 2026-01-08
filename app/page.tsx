import BookingWizard from '@/components/client/BookingWizard';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4 selection:bg-neutral-200">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-neutral-100 min-h-[600px] flex flex-col relative">
        {/* Header Image / Brand */}
        <div className="h-32 bg-[#EAE5DF] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2000&auto=format&fit=crop')] bg-center bg-cover" />
          <div className="z-10 text-center">
            <h1 className="text-2xl font-light tracking-widest text-[#5A5046]">PELUQUER<span className="font-semibold">IA</span></h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8E867E] mt-1">Spa & Wellness</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <BookingWizard />
        </div>

      </div>

      <div className="mt-8 text-neutral-400 text-xs tracking-wider">
        POWERED BY JEANKEE AND ANTIGRAVIT
      </div>
    </main>
  );
}
