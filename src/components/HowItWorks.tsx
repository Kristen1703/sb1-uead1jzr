import { motion } from 'framer-motion';
import { CalendarCheck, BookOpen, Wind } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: CalendarCheck,
    title: 'Agendamento',
    description:
      'Entre em contato pelo WhatsApp e escolha a data e horário ideal para o seu voo. Atendimento rápido e sem burocracia.',
  },
  {
    number: '02',
    icon: BookOpen,
    title: 'Briefing em Solo',
    description:
      'Antes de decolar, receba todas as instruções de segurança e saiba exatamente o que esperar durante o voo.',
  },
  {
    number: '03',
    icon: Wind,
    title: 'O Voo',
    description:
      'Chegou a hora! Aproveite cada segundo da adrenalina e da paisagem lá de cima. Um momento que você vai lembrar para sempre.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-5 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sky-500 text-sm font-semibold uppercase tracking-widest">
            Processo Simples
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Como Funciona?
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto text-base">
            Em 3 passos simples você vai do sonho ao voo.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line – desktop only */}
          <div className="hidden md:block absolute top-12 left-[calc(16.666%+16px)] right-[calc(16.666%+16px)] h-0.5 bg-gray-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.18, duration: 0.6 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-sky-50 border-2 border-sky-200 flex items-center justify-center shadow-sm">
                    <step.icon className="w-8 h-8 text-sky-500" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-extrabold flex items-center justify-center shadow">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
