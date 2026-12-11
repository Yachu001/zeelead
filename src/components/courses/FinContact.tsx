import { useEffect, useState } from "react";

type FinContactProps = {
  phone?: string;          // display text
  phoneHref?: string;      // digits with country code, no "+"
  email?: string;
  enquireHref?: string;
  bankName?: string;
};

export default function FinContact({
  phone = "+91 62359 99666",
  phoneHref = "916235999666",
  email = "admissions@zeelead.in",
  enquireHref = "#enquiry",
  bankName = "Manjeri Finance Track",
}: FinContactProps) {
  const [date, setDate] = useState("");

  // set on the client so it never mismatches server-rendered HTML
  useEffect(() => {
    setDate(
      new Date()
        .toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" })
        .replace(/\//g, " / ")
    );
  }, []);

  return (
    <section className="fc-contact" id="contact" data-navbar-theme="light">
      <style>{css}</style>

      <article className="fc-cheque" aria-label="Admissions and counselling">
        <header className="fc-top">
          <div>
            <span className="fc-eyebrow">Admissions &amp; Counselling</span>
            <div className="fc-bank">{bankName}</div>
          </div>
          <div className="fc-date">
            DATE <span className="fc-dateval">{date || "\u00a0"}</span>
          </div>
        </header>

        <div className="fc-body">
          <div className="fc-field">
            <span className="fc-tag">
              Pay
              <br />
              to
            </span>
            <div className="fc-fill">
              <h2>Ready to Start Your Finance Track?</h2>
            </div>
          </div>

          <a className="fc-amount" href={enquireHref}>
            <span className="fc-rs">₹</span>
            <span className="fc-lbl">Admission enquiry</span>
            <span className="fc-go">Enquire Now →</span>
          </a>

          <div className="fc-field">
            <span className="fc-tag">Rupees</span>
            <div className="fc-fill fc-words">
              Connect with our Manjeri admissions team for upcoming batch dates, fee details, and
              course guidance.
            </div>
          </div>

          <a
            className="fc-wa"
            href={`https://wa.me/${phoneHref}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />
            </svg>
            Chat on WhatsApp
          </a>

          <div className="fc-memorow">
            <div className="fc-memo">
              <span className="fc-tag">Memo</span>
              <ul>
                <li>
                  <a href={`tel:+${phoneHref}`}>
                    <small>Phone</small>
                    <b>{phone}</b>
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/${phoneHref}`} target="_blank" rel="noopener noreferrer">
                    <small>WhatsApp</small>
                    <b>{phone}</b>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${email}`}>
                    <small>Email</small>
                    <b>{email}</b>
                  </a>
                </li>
              </ul>
            </div>

            <div className="fc-sign">
              <div className="fc-hand">Admissions Team</div>
              <div className="fc-rule">Authorised signatory</div>
            </div>
          </div>
        </div>

        <div className="fc-micr" aria-hidden="true">
          <span>⑆ 000123 ⑆</span>
          <span>62359 99666 ⑈</span>
          <span>FIN-TRACK ⑈ 01</span>
        </div>
      </article>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@700;800&family=Share+Tech+Mono&display=swap");

.fc-contact {
  --bg: #F8F7E6;
  --ink: #152B23;
  --deep: #071A10;
  --muted: #5C5646;
  --paper: #FFFDF7;
  --green: #0D5C2F;
  --mint: #84CDA7;
  --straw: #EDD2A2;
  --twine: #C8A065;
  --cumin: #A54C2E;
  --line: rgba(200, 160, 101, 0.55);
  background: var(--bg);
  padding: 64px 24px;
  font-family: "DM Sans", system-ui, sans-serif;
  color: var(--ink);
  border-top: 1px solid rgba(200, 160, 101, 0.35);
}
.fc-contact *, .fc-contact *::before, .fc-contact *::after { box-sizing: border-box; }
.fc-contact h2, .fc-contact ul, .fc-contact li { margin: 0; }

.fc-cheque {
  position: relative;
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 40px 0;
  background:
    repeating-linear-gradient(135deg, rgba(13,92,47,.07) 0 2px, transparent 2px 7px) top / 100% 14px no-repeat,
    var(--paper);
  border: 2px solid var(--ink);
  border-radius: 14px;
  box-shadow: 8px 8px 0 rgba(21,43,35,.22);
  overflow: hidden;
}
.fc-cheque::before {
  content: "₹";
  position: absolute;
  right: 24%;
  top: 22%;
  font: 800 260px/1 "Plus Jakarta Sans", sans-serif;
  color: var(--twine);
  opacity: .12;
  pointer-events: none;
}

.fc-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; padding-top: 10px; }
.fc-eyebrow { display: block; font-size: 12px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: var(--cumin); }
.fc-bank { font: 800 22px "Plus Jakarta Sans", sans-serif; letter-spacing: -.01em; margin-top: 4px; color: var(--ink); }
.fc-date { display: flex; align-items: center; gap: 10px; font-size: 12px; font-weight: 700; letter-spacing: .14em; color: var(--muted); }
.fc-dateval { font: 600 22px "Caveat", cursive; letter-spacing: 0; color: var(--ink); border-bottom: 1.5px solid var(--ink); padding: 0 10px; min-width: 130px; text-align: center; }

.fc-body { display: grid; grid-template-columns: 1fr 270px; column-gap: 40px; row-gap: 18px; margin-top: 30px; }

.fc-field { display: flex; align-items: flex-end; gap: 14px; }
.fc-tag { flex: none; font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--cumin); line-height: 1.25; padding-bottom: 6px; }
.fc-fill { flex: 1; border-bottom: 1.5px solid var(--twine); padding-bottom: 4px; }
.fc-contact h2 { font: 800 clamp(26px, 3.4vw, 40px)/1.1 "Plus Jakarta Sans", sans-serif; letter-spacing: -.02em; color: var(--ink); }
.fc-words { font-size: 16px; line-height: 1.5; color: rgba(21,43,35,.82); }

.fc-amount {
  grid-column: 2; grid-row: 1; align-self: end;
  display: flex; align-items: center; gap: 10px;
  border: 2px solid var(--ink); border-radius: 8px; background: var(--bg);
  padding: 0 6px 0 16px; height: 64px;
  text-decoration: none; color: var(--ink);
  font: 800 17px "Plus Jakarta Sans", sans-serif;
  transition: background .2s, color .2s, border-color .2s;
}
.fc-rs { font-size: 26px; color: var(--green); }
.fc-lbl { font: 700 11px "DM Sans", sans-serif; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.fc-amount:hover .fc-lbl { color: var(--mint); }
.fc-go { margin-left: auto; background: var(--ink); color: var(--mint); height: 48px; padding: 0 16px; border-radius: 6px; display: grid; place-items: center; white-space: nowrap; font-size: 15px; transition: background .2s, color .2s; }
.fc-amount:hover { background: var(--ink); color: var(--bg); border-color: var(--deep); }
.fc-amount:hover .fc-go { background: var(--mint); color: var(--deep); }

.fc-wa {
  grid-column: 2; grid-row: 2;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  height: 48px; border-radius: 999px; border: 1.5px solid rgba(13,92,47,.35);
  background: rgba(132,205,167,.22); color: var(--ink);
  font: 700 15px "Plus Jakarta Sans", sans-serif; text-decoration: none;
  transition: background .2s, border-color .2s;
}
.fc-wa:hover { background: rgba(132,205,167,.38); border-color: var(--green); }
.fc-wa svg { width: 18px; height: 18px; color: var(--green); }

.fc-memorow { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 270px; column-gap: 40px; align-items: end; margin-top: 6px; }
.fc-memo { display: flex; align-items: flex-start; gap: 14px; }
.fc-memo .fc-tag { padding-top: 8px; padding-bottom: 0; }
.fc-memo ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.fc-memo a { display: block; text-decoration: none; color: var(--ink); padding: 8px 14px; border: 1.5px dashed rgba(200,160,101,.8); border-radius: 8px; background: var(--bg); transition: background .2s, border-color .2s; }
.fc-memo a:hover { background: rgba(132,205,167,.22); border-color: var(--green); }
.fc-memo small { display: block; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--green); font-weight: 700; }
.fc-memo b { font-size: 15px; font-weight: 700; color: var(--ink); }

.fc-sign { text-align: center; }
.fc-hand { font: 600 30px/1 "Caveat", cursive; color: var(--green); padding-bottom: 2px; }
.fc-rule { border-top: 1.5px solid var(--twine); padding-top: 4px; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); font-weight: 700; }

.fc-micr {
  margin: 26px -40px 0; padding: 12px 40px;
  background: rgba(237,210,162,.28); border-top: 1.5px dashed var(--line);
  font: 400 18px "Share Tech Mono", ui-monospace, monospace; letter-spacing: .14em; color: var(--ink);
  display: flex; flex-wrap: wrap; gap: 6px 28px;
}

@media (max-width: 820px) {
  .fc-contact { padding: 40px 16px; }
  .fc-cheque { padding: 22px 20px 0; box-shadow: 5px 5px 0 rgba(21,43,35,.22); }
  .fc-top { flex-direction: column; align-items: flex-start; }
  .fc-body, .fc-memorow { grid-template-columns: 1fr; }
  .fc-amount, .fc-wa { grid-column: 1; grid-row: auto; }
  .fc-memo { flex-direction: column; gap: 6px; }
  .fc-memo .fc-tag { padding-top: 0; }
  .fc-sign { margin-top: 22px; }
  .fc-micr { margin: 22px -20px 0; padding: 12px 20px; font-size: 14px; }
  .fc-cheque::before { right: 4%; top: 30%; }
}
`;