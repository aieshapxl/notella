import { createContext, useEffect, useState } from "react";

export const MyWebsite = createContext();

export const ContextProvider = ({ children }) => {
  // localStorage.clear()
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [onClose, setOnClose] = useState(false)
  const [noteSaved, setNoteSaved] = useState(() => {
    const savedNotes = localStorage.getItem("notella-notes")
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  useEffect(() => {
    localStorage.setItem("notella-notes", JSON.stringify(noteSaved))
  }, [noteSaved])


  return (
    <MyWebsite.Provider
      value={{
        users,
        setUsers,
        currentUser,
        setCurrentUser,
        onClose,
        setOnClose,
        noteSaved,
        setNoteSaved,
        editingNote,
        setEditingNote,
      }}
    >
      {children}
    </MyWebsite.Provider>
  );
};
