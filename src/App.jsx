import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import MailList from "./components/MailList";
import MailViewer from "./components/MailViewer";
import ComposeModal from "./components/ComposeModal";
import { inboxMails, sentMails } from "./data/mails";

export default function App() {
  const [inbox, setInbox] = useState(inboxMails);
  const [sent, setSent] = useState(sentMails);
  const [selectedMail, setSelectedMail] = useState(null);
  const [currentFolder, setCurrentFolder] = useState("Inbox");
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [newMailId, setNewMailId] = useState(null);
  const [composeOpen, setComposeOpen] = useState(false);

  const addMail = (mail) => { setSent([mail, ...sent]); setNewMailId(mail.id); setComposeOpen(false); };

  const deleteMail = (id) => {
    if(currentFolder==="Inbox") setInbox(inbox.filter(m=>m.id!==id));
    else setSent(sent.filter(m=>m.id!==id));
    if(selectedMail?.id===id) setSelectedMail(null);
  };

  const markAsRead = (id) => setInbox(inbox.map(m=>m.id===id?{...m,read:true}:m));

  const unreadCount = inbox.filter(m=>!m.read).length;
  const mailsToShow = currentFolder==="Inbox"?inbox:sent;

  const filteredMails = mailsToShow
    .filter(m=>m.subject.toLowerCase().includes(searchTerm.toLowerCase())||m.sender.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a,b)=>sortBy==="date"?new Date(b.date)-new Date(a.date):a.sender.localeCompare(b.sender));

  return (
    <div className={`${darkMode?"dark":""} flex flex-col md:flex-row h-screen bg-gray-50 dark:bg-gray-900 text-black dark:text-white transition-colors duration-500`}>
      <Sidebar currentFolder={currentFolder} setCurrentFolder={setCurrentFolder} setSelectedMail={setSelectedMail} darkMode={darkMode} toggleDarkMode={()=>setDarkMode(!darkMode)} openCompose={()=>setComposeOpen(true)} />

      <div className="flex flex-col w-full md:w-1/3 border-r border-gray-300 dark:border-gray-700 transition-all duration-500 ease-in-out" key={currentFolder}>
        <div className="p-4 font-semibold transition-all duration-500 ease-in-out">
          {currentFolder}{" "}
          {currentFolder==="Inbox"&&<span className={`ml-2 px-2 py-1 rounded-full bg-red-500 text-white text-sm transition-all duration-500 ease-in-out ${unreadCount===0?"opacity-0 scale-0":"opacity-100 scale-100"}`}>{unreadCount} unread</span>}
        </div>

        <div className="p-4 flex items-center justify-between">
          <input type="text" placeholder="Search by sender or subject..." className={`w-full border p-2 rounded focus:outline-none focus:ring transition ${darkMode?"bg-gray-700 border-gray-600 text-white focus:ring-blue-500":"bg-white border-gray-300 text-black focus:ring-blue-200"}`} value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} />
          <select className={`ml-2 border p-2 rounded focus:outline-none transition ${darkMode?"bg-gray-700 border-gray-600 text-white focus:ring-blue-500":"bg-white border-gray-300 text-black focus:ring-blue-200"}`} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="sender">Sort by Sender</option>
          </select>
        </div>

        <MailList mails={filteredMails} selectMail={setSelectedMail} deleteMail={deleteMail} darkMode={darkMode} newMailId={newMailId} />
      </div>

      <MailViewer mail={selectedMail} markAsRead={markAsRead} darkMode={darkMode} />

      {composeOpen&&<ComposeModal addMail={addMail} darkMode={darkMode} />}
    </div>
  );
}
