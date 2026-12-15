import React from "react";
import { NotebookPen, Heart, X } from "lucide-react";
import { useContext } from "react";
import { MyWebsite } from "../context/MyContext";
import { useForm } from "react-hook-form";

const NoteForm = () => {

  const { setOnClose, setNoteSaved, setEditingNote, editingNote } = useContext(MyWebsite);

  const { handleSubmit, reset, register } = useForm()

  const noteFormSubmit = (newNote) => {

    if (editingNote) {
      setNoteSaved((prev) => prev.map((note) => note.id === editingNote.id ? {...note, ...newNote} : note))
    } else {
      const newNoteID = {
        ...newNote,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      }
      setNoteSaved((prev) => [...prev, newNoteID]);
    }

    
    // console.log("note saved");
    // console.log(newNote);
    reset()
    setOnClose(false)
    setEditingNote(null)
  };



  return (
    <section className="flex w-full max-w-3xl items-center justify-center bg-[#fffaf6] px-5 py-3">
      <div className="relative w-full rounded-4xl border border-white/80 bg-white/60 px-10 py-3 shadow-[0_15px_50px_rgba(190,150,170,0.12)] backdrop-blur-xl">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#f9dce7]/60 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#e9def8]/70 blur-3xl" />

        <div className="relative">
          <div className="mb-7 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0f5] text-[#d88eaa]">
              <NotebookPen size={22} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c18da4]">
              a fresh little page
            </span>
            {/* close button */}
            <button
              type="button"
              onClick={() => setOnClose(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff0f0] text-[#d96b78] transition-all duration-300 hover:rotate-90 hover:bg-[#fbdcde] hover:text-[#c94f60]"
            >
              <X size={18} />
            </button>
          </div>

          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#51434e]">
            let's make a note <span className="text-[#e99ab5]">♡</span>
          </h1>

          <p className="mt-2 text-sm text-[#a18b96]">
            collect your thoughts, one little note at a time.
          </p>

          <form onSubmit={handleSubmit(noteFormSubmit)}>
            <div className="mt-8">
              <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                note heading
              </label>

              <input
                {...register("title", 
                  {required: "Title is required"}
                )}
                type="text"
                placeholder="give your note a title..."
                className="h-12 w-full rounded-xl border border-[#f0e5e9] bg-[#fffafc]/80 px-4 text-sm text-[#51434e] outline-none transition-all placeholder:text-[#c3afb9] focus:border-[#e99ab5] focus:ring-4 focus:ring-[#e99ab5]/10"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                your thoughts
              </label>

              <textarea
                {...register("content", {
                  required: "Content is required"
                })}
                placeholder="spill your thoughts here..."
                rows={6}
                className="w-full resize-none rounded-xl border border-[#f0e5e9] bg-[#fffafc]/80 p-4 text-sm leading-7 text-[#51434e] outline-none transition-all placeholder:text-[#c3afb9] focus:border-[#e99ab5] focus:ring-4 focus:ring-[#e99ab5]/10"
              />
            </div>

            <button
              type="submit"
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#e99ab5] text-sm font-semibold text-white shadow-lg shadow-[#e99ab5]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dc88a7]"
            >
              save note <Heart size={16} />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#b69eaa]">
            made with a little love and a lot of thoughts ♡
          </p>
        </div>
      </div>
    </section>
  );
};

export default NoteForm;
