import React from "react";

/* Renders three card types (hero, features, message) to match screenshots */
export default function Card({ data }) {
  const rightWidth = 480; // fixed right column width to match screenshots

  if (data.type === "hero") {
    return (
      <div className="flex gap-10 items-stretch h-full">
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="font-extrabold navy whitespace-pre-line">{data.title}</h2>
          <p className="mt-6 muted max-w-[560px] text-[16px]">{data.body}</p>
        </div>

        <div style={{ width: rightWidth }}>
          <div className="inner-frame frame surface p-6">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center">🤖</div>
              <div className="flex-1" />
            </div>

            {/* vertical tiles (stacked) */}
            <div className="mt-8 flex flex-col gap-4">
              <div className="rounded-lg grad-pink p-5 text-white text-[15px]">You're interested in traveling, and exploring new cultures.</div>
              <div className="rounded-lg grad-blue p-5 text-white text-[15px]">We've created unique lessons and conversations based on those goals.</div>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="cta">Get Started</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (data.type === "features") {
    return (
      <div className="flex gap-10 items-stretch h-full">
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="font-bold navy whitespace-pre-line">{data.title}</h3>
          <p className="mt-6 muted max-w-[560px] text-[16px]">{data.body}</p>
        </div>

        <div style={{ width: rightWidth }}>
          <div className="inner-frame frame p-6">
            <div className="text-sm muted text-center mb-4">Create your own</div>

            <div className="bg-white rounded-md overflow-hidden">
              <div className="flex items-start gap-4 py-3 border-b border-gray-100 px-4">
                <div className="w-8 h-8 rounded-full bg-[var(--blue)] flex items-center justify-center text-white text-sm">🧳</div>
                <div className="text-sm navy">Tourist</div>
              </div>

              <div className="flex items-start gap-4 py-3 border-b border-gray-100 px-4">
                <div className="w-8 h-8 rounded-full bg-[var(--blue)] flex items-center justify-center text-white text-sm">🤝</div>
                <div className="text-sm navy">New friend</div>
              </div>

              <div className="flex items-start gap-4 py-3 px-4">
                <div className="w-8 h-8 rounded-full bg-[var(--blue)] flex items-center justify-center text-white text-sm">🖼️</div>
                <div className="text-sm navy">Talking about the best places to grab dinner in San Francisco.</div>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="cta">Start chatting</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // message type
  return (
    <div className="flex gap-10 items-stretch h-full">
      <div className="flex-1 flex flex-col justify-center">
        <h3 className="font-bold navy">{data.title}</h3>
        <p className="mt-6 muted max-w-[560px]">{data.body}</p>
      </div>

      <div style={{ width: rightWidth }} className="inner-frame frame p-6 flex justify-center items-start">
        <div className="w-[320px] h-[460px] bg-[#f1eefe] rounded-2xl p-4 relative">
          <div className="absolute top-6 left-6 bg-white rounded-lg px-3 py-2 shadow-sm text-sm navy">
            Speak — Hey Audrey, your trip to Mexico is in 6 days!
          </div>

          <div className="mt-20 grid grid-cols-3 gap-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="h-12 bg-[#e7e3f6] rounded-md" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
