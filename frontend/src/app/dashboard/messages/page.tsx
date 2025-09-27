// "use client";

// import { useState } from "react";

// interface Message {
//   id: number;
//   sender: string;
//   text: string;
//   time: string;
//   fromUser?: boolean;
//   read?: boolean;
// }

// interface Contact {
//   id: number;
//   name: string;
//   avatar: string;
//   lastMessage: string;
//   lastTime: string;
//   messages: Message[];
// }

// const contactsData: Contact[] = [
//   {
//     id: 1,
//     name: "John",
//     avatar: "/avatars/john.jpg",
//     lastMessage: "Are you there?",
//     lastTime: "1m ago",
//     messages: [
//       { id: 1, sender: "John", text: "Hey, how are you?", time: "2m ago" },
//       { id: 2, sender: "John", text: "Are you there?", time: "1m ago" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Sarah",
//     avatar: "/avatars/sarah.jpg",
//     lastMessage: "Meeting at 3pm",
//     lastTime: "10m ago",
//     messages: [
//       { id: 3, sender: "Sarah", text: "Meeting at 3pm", time: "10m ago" },
//     ],
//   },
//   {
//     id: 3,
//     name: "Alex",
//     avatar: "/avatars/alex.jpg",
//     lastMessage: "Please reply",
//     lastTime: "20m ago",
//     messages: [
//       { id: 4, sender: "Alex", text: "Can you review my code?", time: "30m ago" },
//       { id: 5, sender: "Alex", text: "I need feedback soon", time: "25m ago" },
//       { id: 6, sender: "Alex", text: "Please reply", time: "20m ago" },
//     ],
//   },
//   {
//     id: 4,
//     name: "Emma",
//     avatar: "/avatars/emma.jpg",
//     lastMessage: "Let’s catch up later",
//     lastTime: "1h ago",
//     messages: [
//       { id: 7, sender: "Emma", text: "Let’s catch up later", time: "1h ago" },
//     ],
//   },
//   {
//     id: 5,
//     name: "Mike",
//     avatar: "/avatars/mike.jpg",
//     lastMessage: "Check your email",
//     lastTime: "1h 55m ago",
//     messages: [
//       { id: 8, sender: "Mike", text: "New project updates!", time: "2h ago" },
//       { id: 9, sender: "Mike", text: "Check your email", time: "1h 55m ago" },
//     ],
//   },
// ];

// export default function MessagesPage() {
//   const [contacts, setContacts] = useState<Contact[]>(contactsData);
//   const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
//   const [reply, setReply] = useState("");

//   const getUnreadCount = (contact: Contact) => {
//     return contact.messages.filter((msg) => !msg.fromUser && !msg.read).length;
//   };

//   const handleSelectContact = (contact: Contact) => {
//     // Mark messages as read
//     const updatedContacts = contacts.map((c) => {
//       if (c.id === contact.id) {
//         const updatedMessages = c.messages.map((msg) =>
//           !msg.fromUser ? { ...msg, read: true } : msg
//         );
//         return { ...c, messages: updatedMessages };
//       }
//       return c;
//     });
//     setContacts(updatedContacts);
//     setSelectedContact(contact);
//     setReply("");
//   };

//   const handleSend = () => {
//     if (reply.trim() && selectedContact) {
//       const newMsg: Message = {
//         id: Date.now(),
//         sender: "You",
//         text: reply,
//         time: "just now",
//         fromUser: true,
//       };
//       selectedContact.messages.push(newMsg);
//       setReply("");

//       const updatedContacts = contacts.map((c) =>
//         c.id === selectedContact.id ? { ...selectedContact } : c
//       );
//       setContacts(updatedContacts);
//       setSelectedContact({ ...selectedContact });
//     }
//   };

//   return (
//     <div className="flex justify-center bg-surface1 overflow-hidden pt-4">
//       <div className="flex w-full max-w-[1100px] h-[80vh] shadow-theme rounded-2xl overflow-hidden border border-color">
//         {/* Left Panel */}
//         <div className="w-1/3 max-w-[320px] border-r border-color bg-surface2 flex flex-col">
//           <h2 className="p-4 text-lg font-semibold border-b border-color">Chats</h2>
//           <div className="flex-1 overflow-y-auto scrollbar-none">
//             {contacts.map((c) => {
//               const unread = getUnreadCount(c);
//               return (
//                 <div
//                   key={c.id}
//                   onClick={() => handleSelectContact(c)}
//                   className={`flex items-center justify-between p-3 cursor-pointer hover:bg-surface3 ${
//                     selectedContact?.id === c.id ? "bg-surface3" : ""
//                   } border-b border-color`}
//                 >
//                   <div className="flex items-center space-x-3">
//                     <img
//                       src={c.avatar}
//                       alt={c.name}
//                       className="w-10 h-10 rounded-full object-cover"
//                     />
//                     <div className="truncate">
//                       <p className="text-sm font-semibold text-primary truncate">{c.name}</p>
//                       <p className="text-xs text-tertiary truncate">{c.lastMessage}</p>
//                     </div>
//                   </div>
//                   <div className="flex flex-col items-end">
//                     <span className="text-[10px] text-tertiary">{c.lastTime}</span>
//                     {unread > 0 && (
//                       <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full mt-1">
//                         {unread}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//         {/* Right Panel */}
//         <div className="flex-1 flex flex-col bg-surface1">
//           {selectedContact ? (
//             <>
//               {/* Header */}
//               <div className="flex items-center p-4 border-b border-color bg-surface2">
//                 <img
//                   src={selectedContact.avatar}
//                   alt={selectedContact.name}
//                   className="w-10 h-10 rounded-full object-cover mr-3"
//                 />
//                 <div>
//                   <h3 className="text-primary font-semibold">{selectedContact.name}</h3>
//                   <p className="text-tertiary text-sm">
//                     {selectedContact.messages[selectedContact.messages.length - 1]?.time}
//                   </p>
//                 </div>
//               </div>

//               {/* Messages */}
//               <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-scrollbar">
//                 {selectedContact.messages.map((msg) => (
//                   <div
//                     key={msg.id}
//                     className={`flex ${msg.fromUser ? "justify-end" : "justify-start"}`}
//                   >
//                     <div
//                       className={`px-3 py-2 rounded-lg max-w-xs ${
//                         msg.fromUser
//                           ? "bg-primary text-white rounded-br-none"
//                           : "bg-surface3 text-primary rounded-bl-none"
//                       }`}
//                     >
//                       <p className="text-sm">{msg.text}</p>
//                       <span className="text-[10px] text-tertiary opacity-70">{msg.time}</span>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Input */}
//               <div className="p-3 border-t border-color bg-surface2 flex items-center">
//                 <input
//                   type="text"
//                   value={reply}
//                   onChange={(e) => setReply(e.target.value)}
//                   placeholder="Type a message..."
//                   className="flex-1 input mr-2"
//                 />
//                 <button onClick={handleSend} className="btn-primary">
//                   Send
//                 </button>
//               </div>
//             </>
//           ) : (
//             <div className="flex-1 flex items-center justify-center text-tertiary">
//               Select a chat to start messaging
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState, useEffect, useRef } from "react";

interface Message {
  id: number;
  sender: string;
  text: string;
  time: string;
  fromUser?: boolean;
  read?: boolean;
}

interface Contact {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
}

const contactsData: Contact[] = [
  {
    id: 1,
    name: "John",
    avatar: "/avatars/john.jpg",
    lastMessage: "Are you there?",
    lastTime: "1m ago",
    messages: [
      { id: 1, sender: "John", text: "Hey, how are you?", time: "2m ago" },
      { id: 2, sender: "John", text: "Are you there?", time: "1m ago" },
    ],
  },
  {
    id: 2,
    name: "Sarah",
    avatar: "/avatars/sarah.jpg",
    lastMessage: "Meeting at 3pm",
    lastTime: "10m ago",
    messages: [
      { id: 3, sender: "Sarah", text: "Meeting at 3pm", time: "10m ago" },
    ],
  },
  {
    id: 3,
    name: "Alex",
    avatar: "/avatars/alex.jpg",
    lastMessage: "Please reply",
    lastTime: "20m ago",
    messages: [
      { id: 4, sender: "Alex", text: "Can you review my code?", time: "30m ago" },
      { id: 5, sender: "Alex", text: "I need feedback soon", time: "25m ago" },
      { id: 6, sender: "Alex", text: "Please reply", time: "20m ago" },
    ],
  },
  {
    id: 4,
    name: "Emma",
    avatar: "/avatars/emma.jpg",
    lastMessage: "Let's catch up later",
    lastTime: "1h ago",
    messages: [
      { id: 7, sender: "Emma", text: "Let's catch up later", time: "1h ago" },
    ],
  },
  {
    id: 5,
    name: "Mike",
    avatar: "/avatars/mike.jpg",
    lastMessage: "Check your email",
    lastTime: "1h 55m ago",
    messages: [
      { id: 8, sender: "Mike", text: "New project updates!", time: "2h ago" },
      { id: 9, sender: "Mike", text: "Check your email", time: "1h 55m ago" },
    ],
  },
];

// Simple emoji data
const emojis = ["😀", "😂", "😍", "🥰", "😎", "🤔", "👍", "❤️", "🔥", "🎉"];

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>(contactsData);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [reply, setReply] = useState("");
  const [isMobileView, setIsMobileView] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [selectedContact, showChat]);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getUnreadCount = (contact: Contact) => {
    return contact.messages.filter((msg) => !msg.fromUser && !msg.read).length;
  };

  const handleSelectContact = (contact: Contact) => {
    // Mark messages as read
    const updatedContacts = contacts.map((c) => {
      if (c.id === contact.id) {
        const updatedMessages = c.messages.map((msg) =>
          !msg.fromUser ? { ...msg, read: true } : msg
        );
        return { ...c, messages: updatedMessages };
      }
      return c;
    });
    setContacts(updatedContacts);
    setSelectedContact(contact);
    setReply("");
    
    // On mobile, show the chat view after selecting a contact
    if (isMobileView) {
      setShowChat(true);
    }
  };

  const handleBackToContacts = () => {
    setShowChat(false);
    setSelectedContact(null);
  };

  const handleSend = () => {
    if (reply.trim() && selectedContact) {
      const newMsg: Message = {
        id: Date.now(),
        sender: "You",
        text: reply,
        time: "just now",
        fromUser: true,
      };
      
      const updatedSelectedContact = {
        ...selectedContact,
        messages: [...selectedContact.messages, newMsg],
        lastMessage: reply.length > 20 ? reply.substring(0, 20) + "..." : reply,
        lastTime: "just now"
      };
      
      setReply("");

      const updatedContacts = contacts.map((c) =>
        c.id === selectedContact.id ? updatedSelectedContact : c
      );
      
      setContacts(updatedContacts);
      setSelectedContact(updatedSelectedContact);
      setShowEmojiPicker(false);
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setReply(prev => prev + emoji);
  };

  // Determine what to show based on screen size and state
  const showContactsList = !isMobileView || !showChat;
  const showChatView = !isMobileView || showChat;

  return (
    <div className="flex justify-center bg-surface1 overflow-hidden pt-4 h-screen">
      <div className="flex w-full max-w-[1100px] h-full md:h-[80vh] shadow-theme rounded-2xl overflow-hidden border border-color">
        {/* Left Panel - Contacts List */}
        {(showContactsList) && (
          <div className={`w-full md:w-1/3 md:max-w-[320px] border-r border-color bg-surface2 flex flex-col ${isMobileView && showChat ? 'hidden' : 'flex'}`}>
            <div className="flex items-center p-4 border-b border-color">
              {isMobileView && (
                <h2 className="text-lg font-semibold flex-1 text-center">Chats</h2>
              )}
              {!isMobileView && (
                <h2 className="text-lg font-semibold">Chats</h2>
              )}
            </div>
            <div className="flex-1 overflow-y-auto scrollbar-none" style={{ maxHeight: isMobileView ? 'calc(100vh - 80px)' : 'none' }}>
              {contacts.map((c) => {
                const unread = getUnreadCount(c);
                return (
                  <div
                    key={c.id}
                    onClick={() => handleSelectContact(c)}
                    className={`flex items-center justify-between p-3 cursor-pointer hover:bg-surface3 ${
                      selectedContact?.id === c.id ? "bg-surface3" : ""
                    } border-b border-color`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-surface3 flex items-center justify-center">
                        <span className="text-lg">{c.name.charAt(0)}</span>
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-semibold text-primary truncate">{c.name}</p>
                        <p className="text-xs text-tertiary truncate">{c.lastMessage}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-tertiary">{c.lastTime}</span>
                      {unread > 0 && (
                        <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full mt-1">
                          {unread}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Panel - Chat View */}
        {(showChatView) && selectedContact && (
          <div className="flex-1 flex flex-col bg-surface1 w-full" style={{ maxHeight: isMobileView ? '100vh' : 'none' }}>
            {/* Header with back button for mobile */}
            <div className="flex items-center p-4 border-b border-color bg-surface2">
              {isMobileView && (
                <button 
                  onClick={handleBackToContacts}
                  className="mr-2 text-primary"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
              <div className="w-10 h-10 rounded-full bg-surface3 flex items-center justify-center mr-3">
                <span className="text-lg">{selectedContact.name.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-primary font-semibold">{selectedContact.name}</h3>
                <p className="text-tertiary text-sm">
                  {selectedContact.messages[selectedContact.messages.length - 1]?.time}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-scrollbar" style={{ maxHeight: isMobileView ? 'calc(100vh - 160px)' : 'none' }}>
              {selectedContact.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.fromUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`px-3 py-2 rounded-lg max-w-xs ${
                      msg.fromUser
                        ? "bg-primary text-white rounded-br-none"
                        : "bg-surface3 text-primary rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <span className="text-[10px] text-tertiary opacity-70">{msg.time}</span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input with emoji picker */}
            <div className="p-3 border-t border-color bg-surface2 flex items-center relative">
              <button 
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-2 text-secondary hover:text-primary mr-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              
              <input
                type="text"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 input mr-2"
              />
              
              <button 
                onClick={handleSend} 
                className="p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors"
                disabled={!reply.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>

              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div 
                  ref={emojiPickerRef}
                  className="absolute bottom-full left-0 mb-2 bg-surface2 border border-color rounded-lg p-2 shadow-lg z-10"
                >
                  <div className="grid grid-cols-5 gap-2">
                    {emojis.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => handleEmojiSelect(emoji)}
                        className="text-xl p-1 hover:bg-surface3 rounded"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Placeholder when no chat is selected on desktop */}
        {!isMobileView && !selectedContact && (
          <div className="flex-1 flex items-center justify-center text-tertiary bg-surface1">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
}