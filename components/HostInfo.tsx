import { Host } from "@/types";

interface HostInfoProps {
  host: Host;
}

export default function HostInfo({ host }: HostInfoProps) {
  return (
    <div className="flex items-center gap-3 py-4 border-b border-zinc-200">
      {/* Avatar placeholder */}
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-200 to-rose-300 flex items-center justify-center text-rose-500 font-bold text-lg shrink-0">
        {host.name.charAt(0).toUpperCase()}
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-800">Anfitrión: {host.name}</p>
        <p className="text-xs text-zinc-500">{host.yearsAsHost} años de experiencia</p>
      </div>
    </div>
  );
}