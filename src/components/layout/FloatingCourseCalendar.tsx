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

interface FloatingCourseCalendarProps {
  /** Pass CMS config from layout.tsx later; defaults to static `courseCalendarConfig` */
  config?: CourseCalendarConfig;
}

export function FloatingCourseCalendar({
  config = courseCalendarConfig,
}: FloatingCourseCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [schoolFilter, setSchoolFilter] = useState<string>("All");
  const [selectedBatch, setSelectedBatch] = useState<CourseBatchItem | null>(
    null
  );

  // Separate click from drag so moving the button doesn't accidentally open/close modal
  const isDraggingRef = useRef(false);

  // Seat Reservation Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    qualification: "Plus Two (+2)",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookedSuccess, setBookedSuccess] = useState(false);

  // Close on Escape key + lock background scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // CMS ON/OFF GUARD: Hide completely if intake is turned off in CMS/config
  if (!config.intakeOpen) {
    return null;
  }

  const visibleBatches = config.batches.filter((batch) => {
    if (batch.status === "closed") return false;
    if (schoolFilter === "All") return true;
    return batch.school === schoolFilter;
  });

  const openModal = () => {
    setSelectedBatch(null);
    setBookedSuccess(false);
    setSubmitError(null);
    setIsOpen(true);
  };

  const handleSelectBatchForBooking = (batch: CourseBatchItem) => {
    setSelectedBatch(batch);
    setBookedSuccess(false);
    setSubmitError(null);
  };

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedBatch) return;

    setSubmitting(true);
    setSubmitError(null);

    const payload = {
      source: "Floating Course Calendar",
      sheetTab: config.sheetTabName,
      submittedAt: new Date().toISOString(),
      batchId: selectedBatch.id,
      batchCode: selectedBatch.batchCode,
      courseTitle: selectedBatch.courseTitle,
      school: selectedBatch.school,
      startDate: selectedBatch.startDate,
      timing: selectedBatch.timing,
      ...formData,
    };

    try {
      const res = await fetch("/api/batch-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.error || "Unable to submit booking right now. Please try again."
        );
      }

      setBookedSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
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
      fullName: "",
      phone: "",
      email: "",
      qualification: "Plus Two (+2)",
      notes: "",
    });
  };

  return (
    <>
      {/* DRAGGABLE FLOATING TRIGGER BUTTON (Placed right above the bottom-right WhatsApp icon) */}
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
          aria-label="Open Upcoming Batches and Course Calendar (drag to move)"
          title="Click to view batch calendar or drag to move anywhere"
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
              {config.buttonBadge}
            </span>
          </div>
        </motion.button>
      </motion.div>

      {/* COURSE CALENDAR & SEAT RESERVATION MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-calendar-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-[#071A10]/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden bg-[#F8F7E6] text-[#152B23] border border-[#C8A065]/45 shadow-2xl"
            >
              {/* MODAL TOP HEADER (Timber Green) */}
              <div className="bg-[#152B23] text-[#F8F7E6] px-5 sm:px-7 py-5 border-b border-[#84CDA7]/20 flex items-start justify-between gap-4 shrink-0">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1D3A2F] border border-[#84CDA7]/30 text-[10px] font-bold uppercase tracking-wider text-[#84CDA7]">
                    <Sparkles className="w-3 h-3" />
                    <span>Manjeri Campus • Offline Intake</span>
                  </div>
                  <h2
                    id="course-calendar-modal-title"
                    className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-[#F8F7E6]"
                  >
                    {selectedBatch
                      ? `Reserve Seat — ${selectedBatch.batchCode}`
                      : config.heading}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F8F7E6]/75 max-w-xl">
                    {selectedBatch
                      ? `${selectedBatch.courseTitle} • Starts ${selectedBatch.startDate}`
                      : config.subheading}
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

              {/* MODAL BODY */}
              <div className="overflow-y-auto p-5 sm:p-7 space-y-6 flex-1">
                {!selectedBatch ? (
                  <>
                    {/* School / Track Filter Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {["All", "Technology", "Finance", "Management"].map(
                          (tab) => {
                            const active = schoolFilter === tab;
                            return (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setSchoolFilter(tab)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#152B23] text-[#F8F7E6]"
                                    : "bg-[#FFFDF7] text-[#152B23] border border-[#C8A065]/40 hover:border-[#152B23]"
                                }`}
                              >
                                {tab === "All" ? "All Tracks" : tab}
                              </button>
                            );
                          }
                        )}
                      </div>

                      <span className="text-xs font-semibold text-[#152B23]/65">
                        {visibleBatches.length} upcoming{" "}
                        {visibleBatches.length === 1 ? "batch" : "batches"}
                      </span>
                    </div>

                    {/* Batch Cards List */}
                    <div className="space-y-4">
                      {visibleBatches.map((batch) => {
                        const isFillingFast = batch.status === "filling-fast";
                        const isWaitlist = batch.status === "waitlist";

                        return (
                          <div
                            key={batch.id}
                            className="rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/45 hover:border-[#152B23] p-5 shadow-xs transition-all space-y-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#152B23] text-[#84CDA7] font-mono text-[10px] font-bold uppercase tracking-wider">
                                  {batch.batchCode}
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-[#A54C2E]">
                                  School of {batch.school}
                                </span>
                              </div>

                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-heading font-extrabold ${
                                  isWaitlist
                                    ? "bg-[#EDD2A2]/60 text-[#A54C2E]"
                                    : isFillingFast
                                    ? "bg-[#A54C2E] text-[#FFFDF7]"
                                    : "bg-[#84CDA7]/30 text-[#0D5C2F]"
                                }`}
                              >
                                <Users className="w-3 h-3" />
                                <span>
                                  {isWaitlist
                                    ? "Waitlist Open"
                                    : `${batch.seatsLeft} of ${batch.totalSeats} seats left`}
                                </span>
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
                                    {batch.schedule} ({batch.timing})
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <GraduationCap className="w-3.5 h-3.5 text-[#152B23]" />
                                    {batch.duration}
                                  </span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectBatchForBooking(batch)
                                }
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] font-heading font-extrabold text-xs sm:text-sm shrink-0 transition-colors cursor-pointer"
                              >
                                <span>
                                  {isWaitlist ? "Join Waitlist" : "Reserve Seat"}
                                </span>
                                <ArrowRight className="w-4 h-4 text-[#EDD2A2]" />
                              </button>
                            </div>

                            <div className="pt-3 border-t border-[#C8A065]/25 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#152B23]/75">
                              <div className="flex flex-wrap gap-2">
                                {batch.highlights.map((hl) => (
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
                                Manjeri Campus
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

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0D5C2F]">
                        Seat Reservation Logged
                      </span>
                      <h3 className="font-heading text-2xl font-extrabold text-[#152B23]">
                        We’ve Reserved Your Priority Slot!
                      </h3>
                      <p className="text-sm text-[#152B23]/80 max-w-md mx-auto leading-relaxed">
                        Thank you,{" "}
                        <strong className="text-[#152B23]">
                          {formData.fullName}
                        </strong>
                        . Your seat request for{" "}
                        <strong className="text-[#0D5C2F]">
                          {selectedBatch.courseTitle} ({selectedBatch.batchCode})
                        </strong>{" "}
                        starting <strong>{selectedBatch.startDate}</strong> has
                        been recorded. Our Manjeri admissions team will contact
                        you shortly on <strong>{formData.phone}</strong>.
                      </p>
                    </div>

                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetFormAndGoBack}
                        className="px-5 py-2.5 rounded-full bg-[#FFFDF7] border border-[#C8A065]/50 hover:border-[#152B23] text-xs font-heading font-bold text-[#152B23] cursor-pointer"
                      >
                        View Other Batches
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="px-6 py-2.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-xs font-heading font-bold text-[#F8F7E6] cursor-pointer"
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
                          Starts {selectedBatch.startDate} •{" "}
                          {selectedBatch.timing}
                        </p>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-[#EDD2A2] text-[#152B23] text-xs font-heading font-extrabold">
                        {selectedBatch.seatsLeft} Seats Remaining
                      </span>
                    </div>

                    {submitError && (
                      <div className="rounded-xl bg-[#A54C2E]/10 border border-[#A54C2E]/40 px-4 py-3 text-xs font-semibold text-[#A54C2E]">
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="batch-book-name"
                          className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                        >
                          Student Full Name *
                        </label>
                        <input
                          id="batch-book-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/40 focus:border-[#0D5C2F] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="batch-book-phone"
                          className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="batch-book-phone"
                          type="tel"
                          required
                          placeholder="+91 90000 00000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/40 focus:border-[#0D5C2F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="batch-book-email"
                          className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="batch-book-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/40 focus:border-[#0D5C2F] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="batch-book-qual"
                          className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                        >
                          Highest Qualification
                        </label>
                        <select
                          id="batch-book-qual"
                          value={formData.qualification}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              qualification: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm text-[#152B23] focus:border-[#0D5C2F] focus:outline-none"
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
                      <label
                        htmlFor="batch-book-notes"
                        className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                      >
                        Preferred Campus Visit Day / Questions (Optional)
                      </label>
                      <textarea
                        id="batch-book-notes"
                        rows={2}
                        placeholder="e.g., I'd like to visit the Manjeri campus this Saturday..."
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="w-full resize-none rounded-xl border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/40 focus:border-[#0D5C2F] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <p className="text-[11px] text-[#152B23]/65">
                        No online payment required now. Our counsellor confirms
                        your seat after campus verification.
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] disabled:opacity-60 text-[#F8F7E6] font-heading font-extrabold text-xs sm:text-sm shrink-0 transition-colors cursor-pointer"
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