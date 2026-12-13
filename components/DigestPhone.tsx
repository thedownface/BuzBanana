import { CountUp } from "./CountUp";
import { BananaMark } from "./Logo";

/** A phone showing the WhatsApp-style profit update, filled with demo data. */
export function DigestPhone() {
  return (
    <figure className="relative mx-auto w-full max-w-[340px]">
      <div className="rounded-[2.6rem] bg-[#141414] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/40">
        <div className="overflow-hidden rounded-[2.1rem] bg-[#ECE5DA] text-[#111]">
          {/* chat header */}
          <div className="flex items-center gap-3 bg-[#1F2C26] px-4 pb-3 pt-6 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F3EFE6] text-[#111]">
              <BananaMark className="h-6 w-6 -rotate-12" />
            </span>
            <div className="leading-tight">
              <p className="text-[0.95rem] font-bold">BuzBanana</p>
              <p className="text-[0.7rem] opacity-70">today at 8:00 am</p>
            </div>
          </div>

          <div className="space-y-2 px-3 pb-6 pt-4">
            <p className="mx-auto w-fit rounded-md bg-white/70 px-2 py-0.5 text-[0.65rem] font-medium text-black/60">TODAY</p>

            <div className="bubble-in relative max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 text-[0.82rem] leading-snug shadow-sm">
              <p className="font-bold">Week 48 · your numbers</p>
              <dl className="mt-2 space-y-1">
                <Row label="Sales delivered" value={<CountUp value={1840000} format="lakh" />} />
                <Row label="Profit after delivery" value={<><CountUp value={610000} format="lakh" /> <span className="text-black/50">(33%)</span></>} />
                <Row label="Profit after ads" value={<CountUp value={190000} format="lakh" />} />
                <Row
                  label="COD orders returned"
                  value={
                    <>
                      <CountUp value={24.1} format="pct" /> <span className="text-[#C2410C]">▲2.3</span>
                    </>
                  }
                />
                <Row label="Blinkit underpaid you" value={<span className="num text-[#C2410C]">₹38,200</span>} />
              </dl>
              <div className="mt-3 rounded-lg bg-[#FFF4C2] px-2.5 py-2">
                <p className="font-bold">One thing to do</p>
                <p className="mt-0.5">
                  Turn off COD on 14 pincodes around Patna and Gaya. They returned 41% of COD orders this month.
                  Saves about <span className="num font-bold">₹46k</span>/week.
                </p>
              </div>
              <p className="mt-1 text-right text-[0.62rem] text-black/40">8:00 ✓✓</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="note absolute -bottom-5 -left-3 rounded-sm px-3 py-2 text-xs font-bold sm:-left-10">
        Example update · demo data for a ₹30 Cr brand
      </figcaption>
    </figure>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-black/60">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
