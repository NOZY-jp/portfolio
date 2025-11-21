"use client";

export default function ScrollDown() {
  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleScroll}
      className="group flex flex-col items-center gap-2 text-foreground/50 hover:text-foreground/80 transition-all duration-300 cursor-pointer"
      aria-label="Scroll down"
    >
      <span className="text-sm font-light tracking-wider">Scroll Down</span>
      <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-2 opacity-60 group-hover:opacity-100">
        <div className="w-1 h-2 bg-current rounded-full animate-bounce"></div>
      </div>
    </button>
  );
}
