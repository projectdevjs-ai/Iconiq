import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { APP_VERSION, CHANGELOG } from '../config/changelog';
import { sfx } from '../lib/fx';
import { enablePush } from '../lib/push';
import { useGame } from '../store/game';

const KEY = 'iconiq-seen-version';
const seen = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const markSeen = () => { try { localStorage.setItem(KEY, APP_VERSION); } catch { /* */ } };
export const pushAsked = () => !('Notification' in window) || Notification.permission !== 'default';

/** Écran « Mise à jour » : reste affiché tant que le joueur n'a pas appuyé sur OK. */
export function WhatsNew() {
  const toast = useGame((s) => s.toast);
  const online = useGame((s) => s.backend?.mode === 'online');
  const [open, setOpen] = useState(() => seen() !== APP_VERSION);
  const notes = CHANGELOG.find((c) => c.version === APP_VERSION);
  const ok = () => { sfx.reveal(3); markSeen(); setOpen(false); };
  return (
    <AnimatePresence>
      {open && notes && (
        <motion.div className="update-screen" role="dialog" aria-modal aria-labelledby="upd-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="update-rays" />
          <motion.div className="update-card" initial={{ scale: 0.7, y: 40, rotate: -3 }} animate={{ scale: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 }}>
            <motion.div className="update-badge" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}>MISE À JOUR {APP_VERSION}</motion.div>
            <h2 id="upd-title" className="h1" style={{ fontSize: 26, textAlign: 'center' }}>{notes.title}</h2>
            <div className="update-list">
              {notes.items.map((it, i) => (
                <motion.div key={it.text} className="update-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.12 }}>
                  <span className="update-ico">{it.icon}</span><span>{it.text}</span>
                </motion.div>
              ))}
            </div>
            {online && !pushAsked() && (
              <button className="btn ghost block" onClick={async () => { toast(await enablePush()); }}>🔔 Activer les notifications</button>
            )}
            <button className="btn gold block update-ok" onClick={ok}>OK, j’ai compris !</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
