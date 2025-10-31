export default function Footer() {
  return (
    <div className="max-w-[900px] mx-auto text-center mt-12">
      <div className="inline-block rounded-full border border-gray-100 px-4 py-1 mb-6 surface">
        <div className="text-sm muted flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#f7f2f9]"></div>
          <span className="text-[13px] navy">Jessica Park</span>
        </div>
      </div>

      <blockquote className="text-[36px] leading-tight text-center navy max-w-[900px] font-semibold">
        “The first time I used Speak Tutor, I couldn’t believe it wasn’t a real person. It feels like it understands my motivations at a deep level.”
      </blockquote>
    </div>
  );
}
