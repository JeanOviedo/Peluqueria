'use client';

import { useActionState } from 'react';
import { loginAction } from '@/actions/auth';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
    const [state, formAction, isPending] = useActionState(loginAction, null);

    return (
        <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-light text-neutral-900 tracking-wide">PELUQUER<span className="font-bold">IA</span></h1>
                    <p className="text-xs text-neutral-400 mt-2 uppercase tracking-widest">Acceso Administrativo</p>
                </div>

                <form action={formAction} className="space-y-4">
                    <div>
                        <input
                            name="username"
                            type="text"
                            placeholder="Usuario"
                            required
                            className="w-full p-4 bg-neutral-50 rounded-xl outline-none focus:ring-2 focus:ring-neutral-900 transition-all border border-transparent placeholder:text-neutral-400 text-sm"
                        />
                    </div>
                    <div>
                        <input
                            name="password"
                            type="password"
                            placeholder="Contraseña"
                            required
                            className="w-full p-4 bg-neutral-50 rounded-xl outline-none focus:ring-2 focus:ring-neutral-900 transition-all border border-transparent placeholder:text-neutral-400 text-sm"
                        />
                    </div>

                    {state?.error && (
                        <div className="p-3 bg-red-50 text-red-600 text-xs rounded-lg text-center font-medium">
                            {state.error}
                        </div>
                    )}

                    <button
                        disabled={isPending}
                        type="submit"
                        className="w-full py-4 bg-neutral-900 text-white rounded-xl font-medium tracking-wide hover:bg-black transition-all disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                        {isPending ? <Loader2 className="animate-spin" size={18} /> : 'INICIAR SESIÓN'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-[10px] text-neutral-300">SECURE ACCESS • {new Date().getFullYear()}</p>
                </div>
            </div>
        </div>
    );
}
