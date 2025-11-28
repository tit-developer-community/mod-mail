import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export default function MailViewer({ mail, markAsRead, darkMode }) {
  const [now, setNow] = useState(dayjs());
  useEffect(() => { if(mail) markAsRead(mail.id); }, [mail]);
  useEffect(() => { const timer = setInterval(()=>setNow(dayjs()),60000); return ()=>clearInterval(timer); }, []);

  if(!mail) return <div className={`flex-1 flex items-center justify-center transition-all duration-500 text-gray-500 ${darkMode?"text-gray-400":""}`}>Select a mail to view</div>;

  return (
    <div className={`flex-1 p-6 overflow-y-auto transition-all duration-500 ${darkMode?"text-white":""}`}>
      <h2 className="text-3xl font-bold mb-2">{mail.subject}</h2>
      <p className={`mb-1 ${darkMode?"text-gray-300":"text-gray-700"}`}>From: {mail.sender}</p>
      <p className={`mb-4 text-sm text-gray-400 dark:text-gray-300`}>
        {dayjs(mail.date).format("DD MMM YYYY, HH:mm")} ({dayjs(mail.date).from(now)})
      </p>
      <div className={`border-t mt-4 pt-4 ${darkMode?"border-gray-700":"border-gray-200"}`}>{mail.body}</div>
    </div>
  );
}

