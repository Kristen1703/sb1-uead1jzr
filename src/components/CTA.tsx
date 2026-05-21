import { motion } from 'framer-motion';

const WHATSAPP_URL = 'https://wa.me/5534999999999?text=Ol%C3%A1%2C%20quero%20agendar%20meu%20voo%20duplo%20de%20paramotor!';

export default function CTA() {
  return (
    <section
      className="relative py-24 px-5 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
      }}
    >
      {/* decorative circles */}
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-2xl" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4"
        >
          Pronto para Realizar o Sonho de Voar?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-white/85 text-lg mb-10"
        >
          Vagas limitadas por dia para garantir a atenção que cada passageiro merece.
          Não deixe para depois!
        </motion.p>
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-12 py-4 rounded-full shadow-xl shadow-orange-500/30 transition-colors duration-200"
        >
          Agendar Meu Voo Agora
        </motion.a>
      </div>
    </section>
  );
}
