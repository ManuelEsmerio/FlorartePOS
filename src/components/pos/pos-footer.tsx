'use client';

import { HardDrive, Keyboard, Printer } from 'lucide-react';

export function PosFooter() {
    return (
        <footer className="h-8 bg-foreground text-muted-foreground text-[10px] font-bold px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5 text-green-400">
                    <span className="w-2 h-2 rounded-full bg-current"></span>
                    SISTEMA EN LÍNEA
                </div>
                <div className="flex items-center gap-1.5">
                    <Printer size={12}/>
                    IMPRESORA TÉRMICA: OK
                </div>
            </div>
            <div className="flex items-center gap-4">
                <span>VERSIÓN 2.4.0</span>
                <span className="text-foreground/20">|</span>
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Keyboard size={12}/> F1 BUSCAR</span>
                    <span className="flex items-center gap-1"><HardDrive size={12}/> F3 PERS.</span>
                    <span className="flex items-center gap-1"><HardDrive size={12}/> F12 PAGAR</span>
                </div>
            </div>
        </footer>
    );
}
