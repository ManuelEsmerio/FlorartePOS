'use client';

import { Circle, Printer } from 'lucide-react';

export function PosFooter() {
    return (
        <footer className="flex h-10 items-center justify-between bg-slate-800 text-slate-300 px-6 text-xs shadow-inner">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <Circle className="h-3 w-3 fill-green-500 text-green-500"/>
                    <span className="font-semibold tracking-wider">SISTEMA EN LÍNEA</span>
                </div>
                <div className="flex items-center gap-2">
                    <Printer className="h-4 w-4"/>
                    <span>IMPRESORA TÉRMICA: OK</span>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <span className="tracking-wider">VERSIÓN 2.4.0</span>
                <div className="flex items-center gap-4 font-mono">
                    <span>F1 BUSCAR</span>
                    <span>F3 PERS.</span>
                    <span>F12 PAGAR</span>
                </div>
            </div>
        </footer>
    );
}
