import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/projects';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative z-0 rounded-t-[36px] bg-[#EEE9FB] px-6 pt-20 pb-28 text-[#1A0A2A] md:rounded-t-[48px] md:px-12 md:pt-28 md:pb-40"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 md:mb-20 md:flex-row md:items-end"
        >
          <h2
            id="capabilities-heading"
            className="font-black uppercase leading-[0.88] tracking-tight text-[#1A0A2A]"
            style={{
              fontSize: 'clamp(3rem, 7.8vw, 6.8rem)',
            }}
          >
            What I Build
          </h2>
          <p className="max-w-[32ch] text-base font-medium text-[#1A0A2A]/70 md:text-right md:text-lg">
            Four disciplines combining motion physics, optical glass, and fast shipping.
          </p>
        </motion.div>

        <div>
          {CAPABILITIES.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group -mx-3 grid gap-4 border-t px-3 py-8 transition-colors duration-200 hover:bg-[#973EE5]/[0.08] md:-mx-5 md:grid-cols-12 md:items-start md:gap-8 md:px-5 md:py-11"
              style={{ borderColor: 'rgba(26, 10, 42, 0.16)' }}
            >
              <div className="md:col-span-2">
                <span className="vesper-num inline-block text-4xl leading-none font-black tabular-nums md:text-5xl lg:text-6xl">
                  {item.number}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="text-2xl font-bold tracking-tight text-[#1A0A2A] transition-colors duration-200 group-hover:text-[#973EE5] sm:text-3xl md:text-[2.1rem] md:leading-[1.08]">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-base leading-relaxed font-normal text-[#1A0A2A]/70 md:text-lg">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1A0A2A]/[0.16] bg-[#973EE5]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#360D58] uppercase transition-colors duration-200 hover:border-[#973EE5]/45 hover:bg-[#973EE5]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
          <div
            className="-mx-3 border-t md:-mx-5"
            style={{ borderColor: 'rgba(26, 10, 42, 0.16)' }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
