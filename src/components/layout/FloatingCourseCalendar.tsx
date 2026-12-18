"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  Loader2,
  MapPin,
  Send,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  courseCalendarConfig,
  type CourseBatchItem,
  type CourseCalendarConfig,
} from "@/data/courseCalendarData";

interface LiveSheetBatch {
  batchId: string;
  totalCapacity: number;
  applied: number;
  verified: number;
  vacant: number;
}

interface FloatingCourseCalendarProps {
  config?: CourseCalendarConfig;
}

export function FloatingCourseCalendar({
  config = courseCalendarConfig,
}: FloatingCourseCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [schoolFilter, setSchoolFilter] = useState<string>("All");
  const [selectedBatch, setSelectedBatch] = useState<CourseBatchItem | null>(null);
  const [liveSeatMap, setLiveSeatMap] = useState<Record<string, LiveSheetBatch>>({});
  const isDraggingRef = useRef(false);

  const [formData, setFormData] = useState({
    studentName: "",
    phone: "",
    whatsapp: "",
    email: "",
    highestEducation: "Plus Two (+2)",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookedSuccess, setBookedSuccess] = useState(false);

  const fetchLiveSeats = () => {
    fetch("/api/batches", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.batches)) {
          const map: Record<string, LiveSheetBatch> = {};
          for (const b of data.batches) {
            if (b.batchId) map[String(b.batchId).trim()] = b;
          }
          setLiveSeatMap(map);
        }
      })
      .catch(() => {
        // Keep CMS defaults if /api/batches is temporarily unreachable
      });
  };

  useEffect(() => {
    fetchLiveSeats();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    fetchLiveSeats();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Merge live Google Sheet counts & mark batches with vacant <= 0 or isActive === false inactive
  const activeBatches = config.batches
    .filter((batch) => batch.isActive !== false && batch.status !== "closed")
    .map((batch) => {
      const live = liveSeatMap[batch.batchCode] || liveSeatMap[batch.id];
      const totalSeats =
        live && live.totalCapacity > 0 ? Number(live.totalCapacity) : batch.totalSeats;
      const applied = live ? Number(live.applied || 0) : Number(batch.appliedSeats || 0);
      const verified = live ? Number(live.verified || 0) : Number(batch.verifiedSeats || 0);
      const vacant = live
        ? Math.max(0, Number(live.vacant ?? totalSeats - verified))
        : Math.max(0, Number(batch.seatsLeft ?? totalSeats - verified));

      return {
        ...batch,
        totalSeats,
        applied,
        verified,
        seatsLeft: vacant,
      };
    })
    .filter((batch) => batch.seatsLeft > 0);

  // Auto-hide when CMS intake toggle is false OR when active batches count reaches 0
  const isCalendarActive = Boolean(config.intakeOpen) && activeBatches.length > 0;
  if (!isCalendarActive) {
    return null;
  }

  const visibleBatches = activeBatches.filter((batch) =>
    schoolFilter === "All" ? true : batch.school === schoolFilter
  );

  const openModal = () => {
    setSelectedBatch(null);
    setBookedSuccess(false);
    setSubmitError(null);
    setIsOpen(true);
  };

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedBatch) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/batch-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          batchId: selectedBatch.batchCode,
          courseName: selectedBatch.courseTitle,
          school: selectedBatch.school,
          studentName: formData.studentName,
          phone: formData.phone,
          whatsapp: formData.whatsapp || formData.phone,
          email: formData.email,
          highestEducation: formData.highestEducation,
          notes: formData.notes,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data.error || "Unable to submit booking right now.");
      }

      setBookedSuccess(true);
      fetchLiveSeats();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetFormAndGoBack = () => {
    setSelectedBatch(null);
    setBookedSuccess(false);
    setSubmitError(null);
    setFormData({
      studentName: "",
      phone: "",
      whatsapp: "",
      email: "",
      highestEducation: "Plus Two (+2)",
      notes: "",
    });
  };

  return (
    <>
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.08}
        onDragStart={() => {
          isDraggingRef.current = true;
        }}
        onDragEnd={() => {
          window.setTimeout(() => {
            isDraggingRef.current = false;
          }, 80);
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-24 right-5 sm:bottom-24 sm:right-6 z-50 touch-none"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (isDraggingRef.current) return;
            openModal();
          }}
          aria-label="Open Upcoming Batches and Course Calendar"
          className="group flex items-center gap-3 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] border border-[#84CDA7]/45 pl-3 pr-4 py-2.5 shadow-[0_14px_34px_rgba(7,26,16,0.36)] transition-colors cursor-grab active:cursor-grabbing select-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#84CDA7] text-[#071A10] shrink-0">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EDD2A2] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EDD2A2]" />
            </span>
          </span>

          <div className="text-left leading-tight">
            <span className="block font-heading text-xs sm:text-sm font-extrabold tracking-tight text-[#F8F7E6]">
              {config.buttonLabel}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EDD2A2]">
              {activeBatches.length} Active {activeBatches.length === 1 ? "Batch" : "Batches"}
            </span>
          </div>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-[#071A10]/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden bg-[#F8F7E6] text-[#152B23] border border-[#C8A065]/45 shadow-2xl"
            >
              <div className="bg-[#152B23] text-[#F8F7E6] px-5 sm:px-7 py-5 border-b border-[#84CDA7]/20 flex items-start justify-between gap-4 shrink-0">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1D3A2F] border border-[#84CDA7]/30 text-[10px] font-bold uppercase tracking-wider text-[#84CDA7]">
                    <Sparkles className="w-3 h-3" />
                    <span>Campus Intake</span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-[#F8F7E6]">
                    {selectedBatch
                      ? `Reserve Seat — ${selectedBatch.batchCode}`
                      : config.heading}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F8F7E6]/75 max-w-xl">
                    {selectedBatch
                      ? `${selectedBatch.courseTitle} • Starts ${selectedBatch.startDate}`
                      : "View upcoming campus intake dates, check remaining seats, and reserve your spot early."}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close course calendar"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#EDD2A2] text-[#F8F7E6] hover:text-[#152B23] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-7 space-y-6 flex-1">
                {!selectedBatch ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {["All", "Technology", "Finance", "Management"].map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setSchoolFilter(tab)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors cursor-pointer ${
                              schoolFilter === tab
                                ? "bg-[#152B23] text-[#F8F7E6]"
                                : "bg-[#FFFDF7] text-[#152B23] border border-[#C8A065]/40 hover:border-[#152B23]"
                            }`}
                          >
                            {tab === "All" ? "All Tracks" : tab}
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-[#152B23]/65">
                        {visibleBatches.length} active{" "}
                        {visibleBatches.length === 1 ? "batch" : "batches"}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {visibleBatches.map((batch) => {
                        const isFillingFast =
                          batch.seatsLeft <= Math.ceil(batch.totalSeats * 0.35);

                        return (
                          <div
                            key={batch.id}
                            className="rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/45 hover:border-[#152B23] p-5 shadow-xs transition-all space-y-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#152B23] text-[#84CDA7] font-mono text-[10px] font-bold uppercase tracking-wider">
                                  {batch.batchCode}
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-[#A54C2E]">
                                  School of {batch.school}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-[#F8F7E6] border border-[#C8A065]/35 text-[10px] font-bold text-[#152B23]">
                                  {batch.mode}
                                </span>
                              </div>

                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-heading font-extrabold ${
                                  isFillingFast
                                    ? "bg-[#A54C2E] text-[#FFFDF7]"
                                    : "bg-[#84CDA7]/30 text-[#0D5C2F]"
                                }`}
                              >
                                <Users className="w-3 h-3" />
                                <span>{batch.seatsLeft} Vacant</span>
                              </span>
                            </div>

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="space-y-2">
                                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#152B23]">
                                  {batch.courseTitle}
                                </h3>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#152B23]/80 font-medium">
                                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0D5C2F]">
                                    <CalendarDays className="w-3.5 h-3.5" />
                                    Starts {batch.startDate}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-[#A54C2E]" />
                                    {batch.schedule} • {batch.timing}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <GraduationCap className="w-3.5 h-3.5 text-[#152B23]" />
                                    {batch.duration}
                                  </span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => setSelectedBatch(batch)}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] font-heading font-extrabold text-xs sm:text-sm shrink-0 transition-colors cursor-pointer"
                              >
                                <span>Reserve Seat</span>
                                <ArrowRight className="w-4 h-4 text-[#EDD2A2]" />
                              </button>
                            </div>

                            {/* Seat Metrics Bar */}
                            <div className="grid grid-cols-4 gap-2 rounded-xl bg-[#F8F7E6] border border-[#C8A065]/30 p-2.5 text-center">
                              <div>
                                <p className="text-[10px] font-bold uppercase text-[#152B23]/60">
                                  Strength
                                </p>
                                <p className="font-heading text-sm font-extrabold">
                                  {batch.totalSeats}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase text-[#152B23]/60">
                                  Applied
                                </p>
                                <p className="font-heading text-sm font-extrabold">
                                  {batch.applied}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase text-[#0D5C2F]">
                                  Verified
                                </p>
                                <p className="font-heading text-sm font-extrabold text-[#0D5C2F]">
                                  {batch.verified}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase text-[#A54C2E]">
                                  Vacant
                                </p>
                                <p className="font-heading text-sm font-extrabold text-[#A54C2E]">
                                  {batch.seatsLeft}
                                </p>
                              </div>
                            </div>

                            {/* 2 Course Highlights + Location */}
                            <div className="pt-2 border-t border-[#C8A065]/25 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#152B23]/75">
                              <div className="flex flex-wrap gap-2">
                                {batch.highlights.slice(0, 2).map((hl) => (
                                  <span
                                    key={hl}
                                    className="px-2.5 py-0.5 rounded-md bg-[#F8F7E6] border border-[#C8A065]/30 font-medium"
                                  >
                                    {hl}
                                  </span>
                                ))}
                              </div>
                              <span className="inline-flex items-center gap-1 text-[#152B23]/65">
                                <MapPin className="w-3 h-3 text-[#A54C2E]" />
                                {batch.campus}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : bookedSuccess ? (
                  <div className="rounded-3xl bg-[#FFFDF7] border border-[#0D5C2F]/30 p-7 sm:p-10 text-center space-y-4">
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#84CDA7] text-[#071A10] flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-heading text-2xl font-extrabold text-[#152B23]">
                      We’ve Reserved Your Priority Slot!
                    </h3>
                    <p className="text-sm text-[#152B23]/80 max-w-md mx-auto">
                      Thank you, <strong>{formData.studentName}</strong>. Your request
                      for{" "}
                      <strong>
                        {selectedBatch.courseTitle} ({selectedBatch.batchCode})
                      </strong>{" "}
                      has been logged.
                    </p>
                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetFormAndGoBack}
                        className="px-5 py-2.5 rounded-full bg-[#FFFDF7] border border-[#C8A065]/50 text-xs font-heading font-bold cursor-pointer"
                      >
                        View Other Batches
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="px-6 py-2.5 rounded-full bg-[#152B23] text-xs font-heading font-bold text-[#F8F7E6] cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <button
                      type="button"
                      onClick={() => setSelectedBatch(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#152B23]/75 hover:text-[#A54C2E] cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to all batches</span>
                    </button>

                    <div className="rounded-2xl bg-[#152B23] text-[#F8F7E6] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#84CDA7]">
                          {selectedBatch.batchCode} • {selectedBatch.mode}
                        </p>
                        <p className="font-heading text-base sm:text-lg font-extrabold">
                          {selectedBatch.courseTitle}
                        </p>
                        <p className="text-xs text-[#F8F7E6]/75 mt-0.5">
                          Starts {selectedBatch.startDate} • {selectedBatch.timing}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#EDD2A2] text-[#152B23] text-xs font-heading font-extrabold">
                        {selectedBatch.seatsLeft} Vacant
                      </span>
                    </div>

                    {submitError && (
                      <div className="rounded-xl bg-[#A54C2E]/10 border border-[#A54C2E]/40 px-4 py-3 text-xs font-semibold text-[#A54C2E]">
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-heading text-xs font-bold mb-1.5">
                          Student Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.studentName}
                          onChange={(e) =>
                            setFormData({ ...formData, studentName: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-heading text-xs font-bold mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-heading text-xs font-bold mb-1.5">
                          WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          value={formData.whatsapp}
                          onChange={(e) =>
                            setFormData({ ...formData, whatsapp: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-heading text-xs font-bold mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-heading text-xs font-bold mb-1.5">
                          Highest Education
                        </label>
                        <select
                          value={formData.highestEducation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              highestEducation: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                        >
                          <option value="SSLC (10th)">SSLC (10th)</option>
                          <option value="Plus Two (+2)">Plus Two (+2)</option>
                          <option value="Diploma / ITI">Diploma / ITI</option>
                          <option value="Undergraduate (Degree)">
                            Undergraduate (Degree)
                          </option>
                          <option value="Postgraduate / Working">
                            Postgraduate / Working
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-heading text-xs font-bold mb-1.5">
                        Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="w-full resize-none rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] disabled:opacity-60 text-[#F8F7E6] font-heading font-extrabold text-xs sm:text-sm cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#84CDA7]" />
                            <span>Reserving...</span>
                          </>
                        ) : (
                          <>
                            <span>Confirm Seat Request</span>
                            <Send className="w-4 h-4 text-[#84CDA7]" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FloatingCourseCalendar;