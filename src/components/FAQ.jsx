"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const preguntas = [
    {
        pregunta: "¿Qué tipo de café ofrece Café Central?",
        respuesta:
            "Ofrecemos café de especialidad, con distintas preparaciones para que puedas disfrutar de una experiencia única en cada taza.",
    },
    {
        pregunta: "¿Cuentan con opciones de pastelería artesanal?",
        respuesta:
            "Sí, nuestra propuesta incluye pastelería artesanal y productos seleccionados para acompañar cada café.",
    },
    {
        pregunta: "¿Dónde está ubicado Café Central?",
        respuesta:
            "Nos encontrás en Av. Santa Fe 1850, en el barrio de Recoleta, Buenos Aires.",
    },
    {
        pregunta: "¿Cuáles son los horarios de atención?",
        respuesta:
            "Nuestro horario es de lunes a viernes de 08:00 a 20:00 hs y sábados y domingos de 09:00 a 21:00 hs.",
    },
    {
        pregunta: "¿Puedo realizar consultas por WhatsApp?",
        respuesta:
            "¡Por supuesto! Podés comunicarte con nosotros a través del botón de WhatsApp disponible en nuestra página.",
    },
    {
        pregunta: "¿Organizan catas y talleres de café?",
        respuesta:
            "Sí, organizamos experiencias, catas y talleres para descubrir más sobre el mundo del café de especialidad.",
    },
];

export default function FAQ() {
    const [abierta, setAbierta] = useState(null);

    return (
        <section className="bg-[#faf7f2] px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-4xl">

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 text-center"
                >
                    <span className="text-xs font-semibold uppercase tracking-[4px] text-amber-800">
                        Estamos para ayudarte
                    </span>

                    <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                        Preguntas frecuentes
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-relaxed text-stone-600">
                        Todo lo que necesitás saber para disfrutar de Café Central.
                    </p>
                </motion.div>

                <div className="divide-y divide-[#d8cbb8] border-y border-[#d8cbb8]">
                    {preguntas.map((item, index) => {
                        const estaAbierta = abierta === index;

                        return (
                            <motion.div
                                key={item.pregunta}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setAbierta(estaAbierta ? null : index)
                                    }
                                    aria-expanded={estaAbierta}
                                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                                >
                                    <span className="text-base font-semibold text-[#30251f] md:text-lg">
                                        {item.pregunta}
                                    </span>

                                    <motion.span
                                        animate={{ rotate: estaAbierta ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="shrink-0 text-xl text-amber-800"
                                        aria-hidden="true"
                                    >
                                        +
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {estaAbierta && (
                                        <motion.div
                                            key="respuesta"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="max-w-3xl pb-6 pr-8 leading-7 text-stone-600">
                                                {item.respuesta}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}