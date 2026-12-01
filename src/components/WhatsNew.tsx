import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { APP_VERSION, CHANGELOG } from '../config/changelog';
import { sfx } from '../lib/fx';
import { enablePush } from '../lib/push';
import { useGame } from '../store/game';

const KEY = 'iconiq-seen-version';
const seen = () => { try { return localStorage.getItem(KEY); } catch { return APP_VERSION; } };
const markSeen = () => { try { localStorage.setItem(KEY, APP_VERSION); } catch { /* */ } };
export const pushAsked = () => 'Notification' in window && Notification.permission !== 'default';

/** Fenêtre « Nouveautés » après une mise à jour. */
export function WhatsNew() {
  const toast = useGame((s) => s.toast);
  const online = useGame((s) => s.backend?.mode === 'online');
  const [open, setOpen] = useState(() => { const v = seen(); if (!v) { markSeen(); return false; } return v !== APP_VERSION; });
  const notes = CHANGELOG.find((c) => c.version === APP_VERSION);
  const close = () => { markSeen(); setOpen(false); };
  return (
    <AnimatePresence>
      {open && notes && (
        <motion.div className="overlay whatsnew-wrap" style={{ zIndex: 135, display: 'grid', placeItems: 'center', padding: 16 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div className="glass whatsnew" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.85, y: 30 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
            <div className="whatsnew-badge">🆕 Mise à jour {APP_VERSION}</div>
            <h2 className="h1" style={{ fontSize: 24 }}>{notes.title}</h2>
            <ul>{notes.items.map((t) => <li key={t}>{t}</li>)}</ul>
            {online && !pushAsked() && (
              <button className="btn gold block" onClick={async () => { toast(await enablePush()); }}>🔔 Activer les notifications</button>
            )}
            <button className="btn block" onClick={() => { sfx.tap(); close(); }}>C’est parti !</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
