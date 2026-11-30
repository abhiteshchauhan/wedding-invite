import { useState } from 'react';
import { X, Check, Loader2 } from 'lucide-react';

const EVENT_OPTIONS = ['Haldi', 'Mehendi & Sangeet', 'Wedding', 'Reception'];
const SHEET_URL = import.meta.env.VITE_RSVP_SHEET_URL;

export default function RsvpModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('1');
  const [selectedEvents, setSelectedEvents] = useState(['Wedding']);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleEvent = (ev) => {
    setSelectedEvents((prev) =>
      prev.includes(ev) ? prev.filter((item) => item !== ev) : [...prev, ev]
    );
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setGuests('1');
    setSelectedEvents(['Wedding']);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (selectedEvents.length === 0) {
      setError('Please select at least one event.');
      return;
    }

    if (!SHEET_URL) {
      setError('RSVP sheet URL is not configured (VITE_RSVP_SHEET_URL).');
      return;
    }

    setSubmitting(true);
    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          name: name.trim(),
          guests,
          events: selectedEvents.join(', '),
        }),
      });
      setSubmitted(true);
    } catch {
      setError('Could not submit your RSVP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-sm border border-[#E11D2E]/55 bg-[#0C0C0F] p-7 text-[#F3F4F6] shadow-[0_24px_60px_rgba(0,0,0,0.95),0_0_55px_rgba(225,29,46,0.3)]">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close RSVP modal"
          className="absolute right-4 top-4 cursor-pointer text-neutral-400 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E11D2E] bg-[#E11D2E]/20 text-[#E11D2E] shadow-[0_0_20px_rgba(225,29,46,0.45)]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="glow-red font-display text-4xl font-extrabold tracking-[0.1em] text-[#E11D2E]">
              YOU&apos;RE ON THE LIST
            </h3>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-neutral-300">
              SEE YOU AFTER DARK, {name.toUpperCase()}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-8 w-full cursor-pointer rounded-sm border border-[#E11D2E]/60 py-3 text-xs font-bold tracking-[0.35em] hover:bg-[#E11D2E]/15"
            >
              CLOSE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="text-[10px] font-bold tracking-[0.4em] text-[#E11D2E]">CONFIRM ATTENDANCE</p>
              <h3 className="shadow-poster mt-1 font-display text-4xl font-extrabold tracking-[0.08em]">SUIT UP</h3>
            </div>

            <div>
              <label className="mb-1.5 block text-[10px] font-bold tracking-[0.3em] text-neutral-300">
                FULL NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bruce Wayne"
                className="w-full rounded-sm border border-neutral-800 bg-black px-3.5 py-2.5 text-sm font-medium text-white outline-none focus:border-[#E11D2E]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[10px] font-bold tracking-[0.3em] text-neutral-300">
                GUESTS
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-sm border border-neutral-800 bg-black px-3.5 py-2.5 text-sm font-medium text-white outline-none focus:border-[#E11D2E]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-neutral-300">
                EVENTS ATTENDING
              </label>
              <div className="grid grid-cols-2 gap-2">
                {EVENT_OPTIONS.map((ev) => {
                  const active = selectedEvents.includes(ev);
                  return (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => toggleEvent(ev)}
                      className={`cursor-pointer rounded-sm border px-2 py-2 text-[11px] font-semibold tracking-[0.12em] transition ${
                        active
                          ? 'border-[#E11D2E] bg-[#E11D2E]/25 text-white shadow-[0_0_16px_rgba(225,29,46,0.3)]'
                          : 'border-neutral-800 bg-black text-neutral-400'
                      }`}
                    >
                      {ev}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#E11D2E]">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="glow-red-box flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#E11D2E] py-3.5 text-xs font-extrabold tracking-[0.35em] text-white hover:bg-[#c81828] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  SENDING...
                </>
              ) : (
                'CONFIRM RSVP'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
