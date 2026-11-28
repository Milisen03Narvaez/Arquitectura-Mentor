import React, { useState } from 'react';

export interface ChatMessage {
  id: string;
  sender: string;
  body: string;
  sentAt: string;
}

export const MessagingFeature: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'tutor.arquitectura@uce.edu.ec',
      body: 'Hola, confirma si ya tienes instalado Java 21 para la práctica de DDD.',
      sentAt: '10:15',
    },
  ]);
  const [draft, setDraft] = useState('');

  const sendMessage = () => {
    if (!draft.trim()) return;
    setMessages([
      ...messages,
      { id: `m-${Date.now()}`, sender: 'estudiante@uce.edu.ec', body: draft.trim(), sentAt: 'Ahora' },
    ]);
    setDraft('');
  };

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Mensajería Interna (messaging)</h2>
        <p className="text-sm text-slate-400">
          Canal directo entre estudiante y tutor asociado a la reserva confirmada.
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {messages.map((msg) => (
            <div key={msg.id} className="rounded-lg bg-[#0B1220] p-3 border border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span className="text-[#38BDF8]">{msg.sender}</span>
                <span>{msg.sentAt}</span>
              </div>
              <p className="text-sm text-slate-200">{msg.body}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-2 text-sm text-white"
          />
          <button
            type="button"
            onClick={sendMessage}
            className="rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B1220]"
          >
            Enviar
          </button>
        </div>
      </div>
    </section>
  );
};
