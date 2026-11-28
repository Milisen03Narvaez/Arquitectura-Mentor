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
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Comunicación Directa
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Mensajería Interna
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Canal directo entre estudiante y tutor asociado a la reserva confirmada.
        </p>
      </header>

      <div className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-6 space-y-4">
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-xl bg-[#E6F4F8] p-3.5 border border-[#0B1220]/10"
            >
              <div className="flex justify-between text-xs text-[#0B1220]/60 mb-1">
                <span className="font-semibold text-[#6366F1]">{msg.sender}</span>
                <span>{msg.sentAt}</span>
              </div>
              <p className="font-sans text-sm text-[#0B1220]">{msg.body}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/40 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#6366F1] focus:outline-none"
          />
          <button
            type="button"
            onClick={sendMessage}
            className="rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#6366F1]/90"
          >
            Enviar
          </button>
        </div>
      </div>
    </section>
  );
};
