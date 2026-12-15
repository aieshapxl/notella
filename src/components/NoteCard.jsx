import React, { useContext } from "react";
import { Heart, Pencil, Trash2, Pin } from "lucide-react";
import { MyWebsite } from "../context/MyContext";

const NoteCard = () => {
  const { noteSaved, setNoteSaved, setOnClose, setEditingNote } =
    useContext(MyWebsite);

  const deleteNote = (index) => {
    setNoteSaved((prev) => prev.filter((_, i) => i !== index))
  }

  const editNote = (elem) => {
    setEditingNote(elem)
    setOnClose(true)
  }
  
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {noteSaved.map((note, index) => (
          <div
            key={index}
            className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#f0e5e9] bg-white/80 p-6 shadow-[0_8px_30px_rgba(190,150,170,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(190,150,170,0.15)]"
          >
            <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#fce8ef] blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#fff0f5] px-3 py-1.5 text-xs font-medium text-[#c18da4]">
                  personal
                </span>

                <button className="text-[#d9a4b8] transition-colors hover:text-[#d96b78]">
                  <Pin size={17} />
                </button>
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#51434e]">
                {note.title}
              </h2>

              <p className="mt-3 line-clamp-4 text-sm leading-7 text-[#967e8b]">
                {note.content}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#f3e9ed] pt-4">
                <div className="flex items-center gap-1.5 text-xs text-[#b69eaa]">
                  <Heart size={13} />
                  {new Date(note.createdAt).toLocaleDateString("en-us", {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => {editNote(note)}} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2ebfa] text-[#987bb4] transition-all hover:bg-[#e7dcf5]">
                    <Pencil size={14} />
                  </button>

                  <button onClick={() => deleteNote(index)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff0f0] text-[#d96b78] transition-all hover:bg-[#fbdcde]">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default NoteCard;
