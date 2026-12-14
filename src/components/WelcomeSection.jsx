import React, { useContext } from "react";
import { Sparkles, Heart, NotebookPen, ArrowRight } from "lucide-react";
import NoteForm from "./NoteForm";
import { MyWebsite } from "../context/MyContext";

const WelcomeSection = () => {

  // const [showNoteForm, setShowNoteForm] = useState(false)
  const { onClose, setOnClose } = useContext(MyWebsite)

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-[#f0e4e9] bg-gradient-to-br from-[#fff1f5] via-[#fffaf6] to-[#f1ebfc] px-8 py-10 sm:px-12 sm:py-12">
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* left section */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f0dce5] bg-white/70 px-4 py-2 text-xs font-semibold text-[#bd829b]">
            <Sparkles size={14} />
            your little corner of thoughts
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#51434e] sm:text-5xl">
            hello, {''}
            <span className="font-serif font-medium italic text-[#df91ae]">
              there!
            </span>
            <br />
            what's on your mind today?
          </h1>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#967e8b]">
            a little space for your big ideas, random thoughts, and everything
            in between. let your mind wander.
          </p>

          <button
            onClick={() => {
              setOnClose(true);
            }}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#e99ab5] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#e99ab5]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#dc88a7] cursor-pointer"
          >
            <NotebookPen size={17} />
            write a little note
            <ArrowRight size={16} />
          </button>
          {onClose && (
            <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs w-full max-lg">
              <NoteForm />
            </div>
          )}
        </div>

        {/* right section */}
        <div className="relative flex min-h-[250px] items-center justify-center">
          <div className="absolute right-8 top-0 rotate-12 text-[#d8bde9]">
            <Sparkles size={30} />
          </div>

          <div className="absolute bottom-5 left-8 -rotate-12 text-[#e9a8bc]">
            <Heart size={28} />
          </div>

          <div className="relative w-full max-w-sm rotate-2 rounded-[1.75rem] border border-white bg-white/80 p-5 shadow-xl shadow-[#b99bb7]/10 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#bd91a5]">
                a little reminder ♡
              </span>
              <span className="text-xs text-[#c9b8c1]">01 / 03</span>
            </div>

            <div className="my-5 rounded-2xl bg-[#fff1f5] p-6">
              <p className="font-serif text-2xl italic leading-relaxed text-[#8e6d7d]">
                "you don't have to have it all figured out."
              </p>
              <div className="mt-5 flex justify-end text-[#df91ae]">
                <Heart size={20} fill="currentColor" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-[#b69eaa]">saved with love</span>
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#e99ab5]" />
                <span className="h-2 w-2 rounded-full bg-[#e8d8f3]" />
                <span className="h-2 w-2 rounded-full bg-[#f3d9c9]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
