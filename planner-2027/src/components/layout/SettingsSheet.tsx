import { useRef, useState } from 'react';
import { BottomSheet } from '../ui/BottomSheet';
import { IconDownload, IconUpload } from '../ui/icons';
import { applyBackup, downloadBackup } from '../../lib/backup';
import { useStore } from '../../store/store';

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsSheet({ open, onClose }: SettingsSheetProps) {
  const { settings, enableDemo, disableDemo } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleImport = async (file: File) => {
    const text = await file.text();
    const res = applyBackup(text);
    setMsg({ ok: res.ok, text: res.message });
    if (res.ok) setTimeout(() => window.location.reload(), 900);
  };

  const toggleDemo = () => {
    if (settings.demoEnabled) {
      if (
        confirm(
          'Désactiver les données de démo effacera toutes les données actuelles et repartira d’un planner vierge. Continuer ?',
        )
      ) {
        disableDemo();
        setMsg({ ok: true, text: 'Données de démo retirées. Planner vierge.' });
      }
    } else {
      if (
        confirm(
          'Réinjecter les données de démo remplacera tes données actuelles. Continuer ?',
        )
      ) {
        enableDemo();
        setMsg({ ok: true, text: 'Données de démo réinjectées.' });
      }
    }
  };

  return (
    <BottomSheet open={open} onClose={onClose} title="Réglages & sauvegarde">
      <div className="space-y-5">
        {/* Sauvegarde */}
        <section>
          <p className="label mb-2">Sauvegarde locale</p>
          <p className="mb-3 text-sm text-zinc-400">
            Toutes tes données vivent sur cet appareil. Exporte-les
            régulièrement en JSON pour ne rien perdre.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-ghost" onClick={downloadBackup}>
              <IconDownload width={18} height={18} /> Exporter
            </button>
            <button
              className="btn-ghost"
              onClick={() => fileRef.current?.click()}
            >
              <IconUpload width={18} height={18} /> Importer
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleImport(f);
              e.target.value = '';
            }}
          />
        </section>

        {/* Données de démo */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Données de démo
              </p>
              <p className="text-xs text-zinc-500">
                Historique d’exemple pour découvrir l’app.
              </p>
            </div>
            <button
              onClick={toggleDemo}
              role="switch"
              aria-checked={settings.demoEnabled}
              className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                settings.demoEnabled ? 'bg-teal' : 'bg-white/15'
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                  settings.demoEnabled ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>
        </section>

        {msg && (
          <p
            className={`rounded-xl px-3 py-2 text-sm ${
              msg.ok
                ? 'bg-teal/10 text-teal-soft'
                : 'bg-red-500/10 text-red-300'
            }`}
          >
            {msg.text}
          </p>
        )}

        <p className="text-center text-[11px] text-zinc-600">
          Planner 2027 · 100 % local · aucune donnée envoyée en ligne
        </p>
      </div>
    </BottomSheet>
  );
}
