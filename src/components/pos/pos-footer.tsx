'use client';

export function PosFooter() {
    return (
        <footer className="h-8 bg-soft-navy text-[10px] font-bold text-white/80 px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    SISTEMA EN LÍNEA
                </div>
                <div className="flex items-center gap-1.5 text-white/50">
                    <span className="material-symbols-outlined text-xs">print</span>
                    IMPRESORA TÉRMICA: OK
                </div>
            </div>
            <div className="flex items-center gap-4">
                <span>VERSIÓN 2.4.0</span>
                <span className="text-white/20">|</span>
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">keyboard</span> F1 BUSCAR</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">edit_note</span> F3 PERS.</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">payments</span> F12 PAGAR</span>
                </div>
            </div>
        </footer>
    );
}
