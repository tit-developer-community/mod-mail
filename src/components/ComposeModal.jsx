import React, { useState } from "react";

export default function ComposeModal({ addMail, darkMode }) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleSend = () => {
    if(!subject || !body) return;
    addMail({ subject, body, sender:"admin@example.com", id:Date.now(), read:true, date:new Date().toISOString() });
    setSubject(""); setBody("");
  };

  return (
    <div className={`fixed bottom-6 right-6 w-80 p-4 rounded-lg border shadow-lg transform transition-all duration-300 ease-in-out animate-slideIn
      ${darkMode?"bg-gray-800 border-gray-700 text-white":"bg-white border-gray-200"}`}>
      <h2 className="text-lg font-bold mb-2">Compose Mail</h2>
      <input type="text" placeholder="Subject" className={`w-full border p-2 mb-2 rounded focus:outline-none focus:ring transition ${darkMode?"border-gray-600 focus:ring-blue-500 bg-gray-700 text-white":"border-gray-300 focus:ring-blue-200"}`} value={subject} onChange={e=>setSubject(e.target.value)} />
      <textarea placeholder="Body" className={`w-full border p-2 mb-2 rounded focus:outline-none focus:ring transition ${darkMode?"border-gray-600 focus:ring-blue-500 bg-gray-700 text-white":"border-gray-300 focus:ring-blue-200"}`} value={body} onChange={e=>setBody(e.target.value)} />
      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition w-full" onClick={handleSend}>Send</button>
    </div>
  );
}
