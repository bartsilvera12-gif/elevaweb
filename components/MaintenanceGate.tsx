"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";

// Flag hardcodeada: para desactivarlo hay que cambiar esto a false y rebuildar.
// El admin puede entrar siempre; el resto del sitio ve el cartel.
const MAINTENANCE_ON = false;
const BYPASS = ["/admin", "/ingresar"];

export default function MaintenanceGate() {
  const pathname = usePathname() || "/";
  if (!MAINTENANCE_ON) return null;
  if (BYPASS.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-[#240453] via-[#1A003F] to-[#120028] text-white flex items-center justify-center p-6 overflow-auto">
      <div className="max-w-md w-full text-center">
        <Image src="/logo-eleva-trans.png" alt="ELEVA" width={200} height={60} className="h-14 w-auto mx-auto brightness-0 invert mb-10" priority />
        <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Volvemos pronto</h1>
        <p className="text-white/80 mt-4 text-base leading-relaxed">
          Estamos haciendo algunos ajustes en el sitio. En unos días vas a poder comprar normalmente.
        </p>
        <p className="text-white/60 text-sm mt-6">
          Gracias por tu paciencia.
          <br />— Equipo ELEVA
        </p>
        <a href="https://wa.me/595986121439" className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 rounded bg-[color:var(--color-accent)] hover:brightness-110 text-white text-sm font-bold transition">
          Escribinos por WhatsApp
        </a>
      </div>
    </div>
  );
}
