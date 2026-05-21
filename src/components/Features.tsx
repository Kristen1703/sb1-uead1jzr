import { motion } from 'framer-motion';
import { Shield, Video, Smile } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Segurança em 1º Lugar',
    description:
      'Equipamentos revisados periodicamente e piloto certificado com centenas de horas de voo. Sua segurança é nossa prioridade absoluta.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
  },
  {
    icon: Video,
    title: 'Registros Incríveis',
    description:
      'Opção de gravação em 4K para você guardar esse momento único e compartilhar com quem ama. Memórias eternas do alto do céu.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
  },
  {
    icon: Smile,
    title: 'Acessível para Todos',
    description:
      'Não exige experiência prévia. Perfeito para quem sonha em voar pela primeira vez. De 16 a 80 anos — o céu é para todos!',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Features() {
  return (
    <section id="features" className="py-20 px-5 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sky-500 text-sm font-semibold uppercase tracking-widest">
            Nossos Diferenciais
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Por que Voar Conosco?
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Cada detalhe é pensado para que você viva a experiência mais segura e emocionante
            da sua vida.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className={`rounded-2xl border ${f.border} ${f.bg} p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow duration-300`}
            >
              <div className={`w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm mb-5`}>
                <f.icon className={`w-7 h-7 ${f.color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
