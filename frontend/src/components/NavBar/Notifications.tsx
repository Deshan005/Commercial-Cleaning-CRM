"use client";

import { useState, useRef, useEffect } from "react";
import Icon from "./Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
}

const mockNotifications: Notification[] = [
  { id: 1, title: "New comment", description: "John commented on your post.", time: "5m ago" },
  { id: 2, title: "New follower", description: "Sarah started following you.", time: "20m ago" },
  { id: 3, title: "System update", description: "Maintenance scheduled for tonight.", time: "1h ago" },
  { id: 4, title: "Task assigned", description: "Alex assigned you a new task.", time: "3h ago" },
  { id: 5, title: "Reminder", description: "Don't forget your 4pm meeting.", time: "5h ago" },
  { id: 6, title: "Promotion", description: "Get 20% off this week only.", time: "1d ago" },
];

const Notifications = () => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close notifications when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* Bell button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-surface2 transition"
        aria-label="Notifications"
      >
        <Icon name="bell" className="text-primary" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-surface2 rounded-2xl shadow-xl z-50 max-h-80 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-3 border-b border-surface3/40">
            <h2 className="text-base font-semibold text-primary">Notifications</h2>
          </div>

          {/* Notifications list with custom scrollbar */}
          <div className="overflow-y-auto flex-1 chat-scrollbar">
            <div className="p-3 space-y-3">
              {mockNotifications.slice(-4).map((n) => (
                <div key={n.id} className="p-3 bg-surface3 rounded-xl hover:bg-surface2 cursor-pointer">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-semibold text-primary">{n.title}</p>
                    <span className="text-[10px] text-tertiary whitespace-nowrap ml-2 mt-0.5">{n.time}</span>
                  </div>
                  <p className="text-xs text-tertiary truncate mt-1">{n.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-surface3/40">
            <Link
              href="/dashboard/notifications"
              className="block text-center text-sm text-blue-400 hover:underline"
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;