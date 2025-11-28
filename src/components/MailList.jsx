import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { FaTrash } from "react-icons/fa"; // <-- import trash icon
dayjs.extend(relativeTime);

export default function MailList({ mails, selectMail, deleteMail, darkMode, newMailId }) {
  const [highlightedMail, setHighlightedMail] = useState(null);
  const [now, setNow] = useState(dayjs());

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (newMailId) {
      setHighlightedMail(newMailId);
      setTimeout(() => setHighlightedMail(null), 1000);
    }
  }, [newMailId]);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const mailEl = e.target.closest(".mail-item");
    mailEl.classList.add("animate-delete");
    setTimeout(() => deleteMail(id), 400);
  };

  return (
    <div className="overflow-y-auto flex-1 transition-folder">
      {mails.map((mail) => (
        <div
          key={mail.id}
          onClick={() => selectMail(mail)}
          className={`mail-item p-4 border-b cursor-pointer transition transform duration-300 hover:scale-[1.02] flex justify-between items-center
            ${darkMode ? "border-gray-700 hover:bg-gray-800" : "border-gray-300 hover:bg-gray-100"}
            ${!mail.read ? "animate-pulse" : ""}
            ${highlightedMail === mail.id || newMailId === mail.id ? "bg-green-200 dark:bg-green-700 scale-105 transition-all" : ""}
          `}
        >
          <div>
            <p className={`font-semibold ${mail.read ? "font-normal" : "font-bold"}`}>{mail.subject}</p>
            <p className="text-sm truncate text-gray-600 dark:text-gray-300">{mail.sender}</p>
            <p className="text-xs truncate text-gray-500 dark:text-gray-400">{mail.body}</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-gray-400 dark:text-gray-300">{dayjs(mail.date).from(now)}</span>
            <button
              className="text-red-500 hover:text-red-600 transition mt-1"
              onClick={(e) => handleDelete(mail.id, e)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
