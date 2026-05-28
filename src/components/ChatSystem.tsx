import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Search, Award, CheckCircle2, UserCheck, MessageCircle, AlertCircle } from 'lucide-react';
import { ChatMessage, User, Course } from '../types';

interface ChatSystemProps {
  currentUser: User;
  courses: Course[];
  chatMessages: ChatMessage[];
  onSendMessage: (courseId: string, content: string, senderId: string, senderName: string) => void;
}

export default function ChatSystem({
  currentUser,
  courses,
  chatMessages,
  onSendMessage,
}: ChatSystemProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-1');
  const [inputText, setInputText] = useState('');
  const [searchText, setSearchText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on chat update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, selectedCourseId]);

  // Determine current active channel's details
  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Filter messages for current selected channel/course
  const filteredMessages = chatMessages.filter((msg) => msg.courseId === selectedCourseId);

  // Filtered courses channels list based on search query
  const availableChatChannels = courses.filter((course) => {
    const rawMatch = course.title + course.instructorName;
    return rawMatch.toLowerCase().includes(searchText.toLowerCase());
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Send custom message to state
    onSendMessage(selectedCourseId, inputText, currentUser.id, currentUser.name);
    setInputText('');

    // If current role is student, trigger a simulated instant feedback from the instructor after 1.5 seconds!
    if (currentUser.role === 'student') {
      const courseIdForAutoReply = selectedCourseId;
      const instructorName = activeCourse.instructorName;
      const instructorId = activeCourse.instructorId;

      setTimeout(() => {
        const autoReplies = [
          `សួស្តីបាទ! សំណួរដ៏ល្អ។ គ្រូបានទទួលសាររបស់ប្អូនហើយ។ ចាំបន្តិចណា គ្រូនឹងបន្ថែមឯកសារស្រាវជ្រាវ (Lecture Code) ជូនប្អូនដើម្បីអនុវត្តបន្ទាប់ពីកិច្ចប្រជុំការងារ។`,
          `បាទសួស្តី! ចំពោះចំណុចនេះ គ្រូបានពន្យល់លម្អិតបន្ថែមក្នុងខ្លឹមសារមេរៀន (Syllabus Lecture Notes)។ ប្អូនអាចទាញយកកូដគំរូមកផ្ទុកដំណើរការសាកល្បងបាន។ ប្រសិនបើនៅមិនទាន់ដើរ អាចផ្ញើរូបភាពកូដកំហុសមកទីនេះបន្ថែម។`,
          `សួស្តីពិសិដ្ឋចាស! ចំពោះសំណួរនេះជាគំនិតច្នៃប្រឌិតទូលំទូលាយណាស់។ សម្រាប់ការរចនា UI/UX មេរៀន Auto-layout ប្អូនគួរផ្ដោតលើ padding ឲ្យបានស្មើគ្នា និងលៃតម្រឹមទំហំ Frame ឲ្យត្រូវនឹង grid 8px ណា៎ចាស។`,
          `Good question! Regarding Business writing, we should always prefer precise, humble, and clear formatting. Try applying the standard email layout templates I shared in module 1.1! Let me know if you need review.`
        ];
        // Pick random reply or appropriate response
        let chosenReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
        if (courseIdForAutoReply === 'course-3') {
          chosenReply = autoReplies[3];
        } else if (courseIdForAutoReply === 'course-2') {
          chosenReply = autoReplies[2];
        }

        onSendMessage(courseIdForAutoReply, chosenReply, instructorId, instructorName);
      }, 1500);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Header warning/info */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 sm:text-base">💬 ប្រព័ន្ធជជែក និងប្រឹក្សាការសិក្សា (Direct Messager)</h1>
            <p className="text-[11px] text-slate-500 leading-normal">
              សួរដេញដោលមេរៀនដោយផ្ទាល់ជាមួយគ្រូ ឬឆ្លើយតបទៅកាន់សិស្សវិញបានភ្លាមៗ។
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-orange-50 border border-orange-100 px-3 py-1 text-[11px] font-bold text-orange-850">
          <AlertCircle className="h-3.5 w-3.5 text-orange-500 shrink-0" />
          <span>អត្តសញ្ញាណបច្ចុប្បន្ន៖ <strong className="text-slate-900 border-b border-orange-300 pb-0.5">{currentUser.name} ({currentUser.role === 'student' ? 'សិស្ស' : 'គ្រូ'})</strong></span>
        </div>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white grid-cols-1 md:grid-cols-4 h-[600px]">
        {/* Left Side: Chat Channels List */}
        <div className="border-r border-slate-200 flex flex-col h-full bg-slate-50/50">
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="រាវរកឈ្មោះគ្រូ ឬវគ្គសិក្សា..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-hidden focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {availableChatChannels.length === 0 ? (
              <p className="p-4 text-center text-xs text-slate-400">រកមិនឃើញឆានែលទេ</p>
            ) : (
              availableChatChannels.map((course) => {
                const isSelected = course.id === selectedCourseId;
                const lastMsg = chatMessages
                  .filter((m) => m.courseId === course.id)
                  .slice(-1)[0];

                return (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourseId(course.id)}
                    className={`w-full p-4 text-left flex gap-3 transition cursor-pointer select-none items-start ${
                      isSelected ? 'bg-blue-50/60' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <img
                      src={currentUser.role === 'student' ? course.instructorAvatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                      alt={course.instructorName}
                      className="h-9 w-9 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 truncate">
                          {currentUser.role === 'student' ? course.instructorName : 'សុខ ពិសិដ្ឋ (សិស្ស)'}
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono shrink-0">
                          {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString('kh-KH', { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                      <h4 className="text-[10px] text-slate-400 truncate mt-0.5">{course.title}</h4>
                      <p className="text-[11px] text-slate-500 truncate mt-1.5 leading-normal">
                        {lastMsg ? lastMsg.content : 'មិនទាន់មានការជជែកគ្នាឡើយ...'}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Middle/Right Side: Active Chat room Pane */}
        <div className="md:col-span-3 flex flex-col h-full bg-slate-50">
          {/* Active channel header info */}
          <div className="flex items-center justify-between bg-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src={currentUser.role === 'student' ? activeCourse.instructorAvatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.role === 'student' ? activeCourse.instructorName : 'សិស្ស ពិសិដ្ឋ'}
                className="h-10 w-10 rounded-full object-cover border border-slate-200"
              />
              <div>
                <h3 className="text-xs font-bold text-slate-900 sm:text-sm">
                  {currentUser.role === 'student' ? `${activeCourse.instructorName} (គ្រូ)` : 'សុខ ពិសិដ្ឋ (សិស្ស)'}
                </h3>
                <span className="inline-block px-1.5 py-0.5 rounded bg-blue-100 text-[10px] font-bold text-blue-800 mt-0.5">
                  {activeCourse.title}
                </span>
              </div>
            </div>
            
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>មានវត្តមានលើយន្តហោះ</span>
            </span>
          </div>

          {/* Messages list bubble viewport */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {filteredMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
                <MessageCircle className="h-10 w-10 text-slate-300 mb-2" />
                <p className="text-xs">មិនទាន់មានសារទំនាក់ទំនងរវាងអ្នកទាំងពីរឡើយ</p>
                <p className="text-[10px] text-slate-400 mt-1">ផ្ញើសារដំបូងរបស់អ្នកដើម្បីចាប់ផ្តើមពិភាក្សា!</p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isMyMessage = msg.senderId === currentUser.id;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-[75%] ${isMyMessage ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    {/* Speaker name */}
                    <span className="text-[9px] text-slate-400 mb-1 font-semibold px-1">
                      {msg.senderName}
                    </span>

                    {/* Speech bubble */}
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed font-sans shadow-2xs text-left ${
                        isMyMessage
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white border border-slate-200/80 text-slate-800 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>

                    {/* Time */}
                    <span className="text-[8px] text-slate-400 mt-1 font-mono">
                      {new Date(msg.timestamp).toLocaleTimeString('kh-KH', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                );
              })
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Submission action footer form */}
          <form onSubmit={handleSend} className="bg-white border-t border-slate-200 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="សរសេរសារឆ្លើយឆ្លងរបស់អ្នកទីនេះ..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-hidden focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="submit"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition shadow-xs"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            
            {/* Swapping tip reminder */}
            {currentUser.role === 'student' && (
              <p className="text-[9px] text-slate-400 mt-2 text-center">
                💡 គន្លឹះ៖ លោកអ្នកអាចចុច "ប្តូរតួនាទី" លើរបារខាងលើ ដើម្បីប្តូរជាគ្រូ រួចចូលមកឆានែលនេះដើម្បីសរសេរឆ្លើយតបមកវិញបានផងដែរ!
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
