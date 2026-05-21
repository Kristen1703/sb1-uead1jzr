import { motion } from 'framer-motion';
import { Award, Clock, Users } from 'lucide-react';

const stats = [
  { icon: Clock, value: '500+', label: 'Horas de Voo' },
  { icon: Users, value: '300+', label: 'Alunos Felizes' },
  { icon: Award, value: '100%', label: 'Voos com Segurança' },
];

export default function About() {
  return (
    <section id="sobre" className="py-20 px-5 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sky-500 text-sm font-semibold uppercase tracking-widest">
            Seu Piloto
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Voando com Quem Entende do Assunto
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-10 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-shrink-0 w-full md:w-80"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/513583578_24151890477769278_8866353164692313202_n.jpg"
                alt="Piloto de Paramotor"
                className="w-full h-80 md:h-96 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Piloto Certificado
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex-1"
          >
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
              Apaixonado por aviação e esportes radicais, com centenas de horas de voo acumuladas
              ao longo de anos de dedicação ao paramotor. Meu objetivo é proporcionar a você
              um momento de pura conexão com o céu, garantindo um pouso tão suave quanto a
              decolagem.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10">
              Cada voo duplo é conduzido com atenção máxima às condições climáticas, ao
              equipamento e ao conforto do passageiro. Você está em boas mãos — pode relaxar
              e simplesmente curtir a vista.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100"
                >
                  <s.icon className="w-5 h-5 text-sky-500 mx-auto mb-2" />
                  <div className="text-2xl font-extrabold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
