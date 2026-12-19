"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Send } from "lucide-react";

export interface WhatsAppQuestion {
  id: string;
  label: string;
  message: string;
}

const DEFAULT_WHATSAPP_QUESTIONS: WhatsAppQuestion[] = [
  {
    id: "courses",
    label: "I need to know about courses",
    message:
      "Hi Zeelead! I need to know more about the courses offered at the Manjeri campus (Tech, Finance, and Management).",
  },
  {
    id: "fees",
    label: "Fee structure & batch details",
    message:
      "Hi Zeelead! Could you share the fee structure and upcoming batch timings?",
  },
  {
    id: "eligibility",
    label: "Am I eligible to join?",
    message:
      "Hi Zeelead! I would like to check my eligibility for your practical courses.",
  },
  {
    id: "counselling",
    label: "Book a counselling session",
    message:
      "Hi Zeelead! I would like to book a counselling session and visit the campus.",
  },
];

function OfficialWhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.06 0-12.79 5.73-12.79 12.79 0 2.256.59 4.458 1.71 6.4L3.1 29.02l6.8-1.784a12.74 12.74 0 0 0 6.104 1.556h.005c7.058 0 12.788-5.73 12.79-12.79a12.72 12.72 0 0 0-3.746-9.048A12.71 12.71 0 0 0 16.004 3.2zm0 23.432h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-4.035 1.058 1.077-3.934-.252-.402a10.58 10.58 0 0 1-1.625-5.654c0-5.86 4.768-10.628 10.632-10.628 2.838 0 5.506 1.106 7.512 3.114a10.56 10.56 0 0 1 3.114 7.518c-.002 5.86-4.77 10.638-10.626 10.638zm5.83-7.96c-.32-.16-1.89-.932-2.183-1.038-.293-.107-.506-.16-.72.16-.212.32-.825 1.038-1.012 1.252-.186.213-.373.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.593-1.896-1.78-2.216-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.667 0 1.574 1.146 3.094 1.306 3.307.16.213 2.256 3.444 5.465 4.83.763.33 1.36.526 1.824.674.766.244 1.464.21 2.015.127.615-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z" />
    </svg>
  );
}

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
  whatsappHref?: string;
  questions?: WhatsAppQuestion[];
}

export function FloatingWhatsApp({
  whatsappNumber = "916235999666",
  whatsappHref,
  questions = DEFAULT_WHATSAPP_QUESTIONS,
}: FloatingWhatsAppProps) {
  const [open, setOpen] = useState(false);
  const isDraggingRef = useRef(false);

  const sanitizedNumber = whatsappNumber.replace(/\D/g, "") || "916235999666";

  const buildWhatsAppUrl = (message: string) => {
    if (whatsappHref) {
      try {
        const parsed = new URL(whatsappHref);
        parsed.searchParams.set("text", message);
        return parsed.toString();
      } catch {
        const separator = whatsappHref.includes("?") ? "&" : "?";
        return `${whatsappHref}${separator}text=${encodeURIComponent(message)}`;
      }
    }
    return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
  };

  const redirectToWhatsApp = (message: string) => {
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        isDraggingRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
      }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 touch-none"
    >
      {/* Prelisted Questions Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onPointerDownCapture={(e) => e.stopPropagation()}
            className="w-80 sm:w-88 rounded-3xl bg-[#F8F7E6] text-[#152B23] border border-[#C8A065]/45 shadow-2xl overflow-hidden touch-auto"
          >
            {/* Header */}
            <div className="bg-[#152B23] text-[#F8F7E6] px-5 py-4 flex items-center justify-between gap-3 border-b border-[#C8A065]/25">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <OfficialWhatsAppIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-heading text-sm font-extrabold text-[#F8F7E6]">
                    Chat on WhatsApp
                  </p>
                  <p className="text-[11px] text-[#84CDA7]">
                    Select a question to start chat
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp questions"
                className="w-8 h-8 rounded-full bg-[#F8F7E6]/10 hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Prelisted Question Buttons */}
            <div className="p-3 space-y-2 bg-[#F8F7E6]">
              {questions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => redirectToWhatsApp(item.message)}
                  className="w-full text-left rounded-2xl bg-[#FFFDF7] hover:bg-[#152B23] text-[#152B23] hover:text-[#F8F7E6] border border-[#C8A065]/35 hover:border-[#152B23] px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer group"
                >
                  <span className="font-heading text-xs sm:text-sm font-bold leading-snug">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A54C2E] group-hover:text-[#84CDA7] shrink-0 transition-colors" />
                </button>
              ))}

              {/* Direct General Message Option */}
              <button
                type="button"
                onClick={() =>
                  redirectToWhatsApp(
                    "Hi Zeelead! I have a question regarding admissions and courses."
                  )
                }
                className="w-full text-left rounded-2xl bg-[#84CDA7]/30 hover:bg-[#84CDA7] text-[#152B23] border border-[#84CDA7]/60 px-4 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="text-xs font-heading font-extrabold">
                  Start general chat
                </span>
                <Send className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Draggable Official-Style WhatsApp Floating Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          if (isDraggingRef.current) return;
          setOpen((prev) => !prev);
        }}
        aria-label="Open WhatsApp quick questions (drag to reposition)"
        aria-expanded={open}
        title="Click for questions or drag to move"
        className="w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white border-2 border-white/80 shadow-[0_12px_30px_rgba(37,211,102,0.45)] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      >
        {open ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <OfficialWhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        )}
      </motion.button>
    </motion.div>
  );
}