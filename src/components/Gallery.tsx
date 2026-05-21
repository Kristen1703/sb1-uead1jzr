import { motion } from 'framer-motion';

const images = [
  {
    src: '/647046952_26320980770860227_7959694772452134372_n.jpg',
    alt: 'Voo de paramotor sobre paisagem verde com rio ao fundo',
    span: 'md:row-span-2',
  },
  {
    src: '/649109484_26323601370598167_2030647137701090514_n.jpg',
    alt: 'Vista aérea do rio e cidade de Uberlândia',
    span: '',
  },
  {
    src: '/688870982_26952477211043910_6073342931145054991_n.jpg',
    alt: 'Voo duplo de paramotor ao pôr do sol',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 px-5 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sky-500 text-sm font-semibold uppercase tracking-widest">
            Galeria
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Veja Como é Voar
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto text-base">
            Paisagens reais capturadas nos nossos voos sobre Uberlândia e região.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:grid-rows-2">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              className={`overflow-hidden rounded-2xl shadow-md ${img.span} ${i === 0 ? 'md:col-span-1' : ''}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 md:h-full object-cover hover:scale-105 transition-transform duration-500"
                style={{ minHeight: i === 0 ? '540px' : '256px' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
