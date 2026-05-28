import React, { useState, useEffect } from 'react';
import { User, Course, Enrollment, Transaction, ChatMessage, Review } from './types';
import { INITIAL_COURSES, INITIAL_REVIEWS, INITIAL_CHAT_MESSAGES } from './data';
import Navbar from './components/Navbar';
import CourseCard from './components/CourseCard';
import CourseDetail from './components/CourseDetail';
import StudentDashboard from './components/StudentDashboard';
import InstructorDashboard from './components/InstructorDashboard';
import ChatSystem from './components/ChatSystem';
import { Sparkles, Coins, CheckCircle2, ShoppingCart, X, Plus } from 'lucide-react';

export default function App() {
  // 1. Core State Handlers (with LocalStorage backup for persistent client state)
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const backup = localStorage.getItem('u_user');
    return backup
      ? JSON.parse(backup)
      : {
          id: 'std-default',
          name: 'សុខ ពិសិដ្ឋ',
          email: 'maisieclarke641@gmail.com',
          role: 'student',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          balance: 150.0, // initial test cash for purchases
        };
  });

  const [instructorUser, setInstructorUser] = useState<User>(() => {
    const backup = localStorage.getItem('u_instructor');
    return backup
      ? JSON.parse(backup)
      : {
          id: 'inst-1',
          name: 'លោកគ្រូ សុខ ជា',
          email: 'instructor@sala.edu.kh',
          role: 'instructor',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          balance: 240.20, // instructor earnings balance
        };
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const backup = localStorage.getItem('u_courses');
    return backup ? JSON.parse(backup) : INITIAL_COURSES;
  });

  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => {
    const backup = localStorage.getItem('u_enrollments');
    // Start with 1 default enrolled course (e.g. course-2, UI/UX course) so there is some classroom context immediately
    return backup
      ? JSON.parse(backup)
      : [
          {
            courseId: 'course-2',
            completedLessons: ['c2-m1-l1'],
            enrolledAt: new Date().toISOString(),
          },
        ];
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const backup = localStorage.getItem('u_transactions');
    return backup
      ? JSON.parse(backup)
      : [
          {
            id: 'tx-1',
            courseId: 'course-2',
            courseTitle: 'មូលដ្ឋានគ្រឹះការរចនា UI/UX និងការប្រើប្រាស់ Figma សម្រាប់អ្នកផ្តើមដំបូង',
            amount: 29.99,
            senderName: 'សុខ ពិសិដ្ឋ',
            date: new Date(Date.now() - 86400000 * 5).toISOString(),
            type: 'purchase',
          },
          {
            id: 'tx-1-earn',
            courseId: 'course-2',
            courseTitle: 'មូលដ្ឋានគ្រឹះការរចនា UI/UX និងការប្រើប្រាស់ Figma សម្រាប់អ្នកផ្តើមដំបូង',
            amount: 29.99,
            senderName: 'សុខ ពិសិដ្ឋ',
            date: new Date(Date.now() - 86400000 * 5).toISOString(),
            type: 'earning',
          },
        ];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const backup = localStorage.getItem('u_chat_messages');
    return backup ? JSON.parse(backup) : INITIAL_CHAT_MESSAGES;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const backup = localStorage.getItem('u_reviews');
    return backup ? JSON.parse(backup) : INITIAL_REVIEWS;
  });

  // 2. Active View states
  const [activeTab, setActiveTab] = useState<'marketplace' | 'my-learning' | 'instructor' | 'chat'>('marketplace');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Checkout Modal status
  const [checkoutCourse, setCheckoutCourse] = useState<Course | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Search & Filters inputs
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Synchronize LocalStorage
  useEffect(() => {
    localStorage.setItem('u_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('u_instructor', JSON.stringify(instructorUser));
  }, [instructorUser]);

  useEffect(() => {
    localStorage.setItem('u_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('u_enrollments', JSON.stringify(enrollments));
  }, [enrollments]);

  useEffect(() => {
    localStorage.setItem('u_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('u_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('u_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Available unique categories
  const categoriesList: string[] = Array.from(new Set(courses.map((c) => c.category))) as string[];

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Switch between roles
  const handleSwitchRole = (role: 'student' | 'instructor') => {
    if (role === 'student') {
      // Toggle to student profile
      setCurrentUser({
        ...currentUser,
        role: 'student',
      });
      setActiveTab('marketplace');
    } else {
      // Toggle to instructor profile
      setCurrentUser({
        ...currentUser,
        role: 'instructor',
      });
      setActiveTab('instructor');
    }
    setSelectedCourse(null);
  };

  // Top up simulated money
  const handleAddFunds = () => {
    setCurrentUser((prev) => ({
      ...prev,
      balance: prev.balance + 100.0,
    }));
  };

  // Checkout workflow
  const handleEnrollBtn = (course: Course) => {
    setCheckoutCourse(course);
    setCheckoutSuccess(false);
  };

  const handleConfirmCheckout = () => {
    if (!checkoutCourse) return;

    if (currentUser.balance < checkoutCourse.price) {
      alert('⚠️ កំហុស៖ ទឹកប្រាក់សាកល្បងរបស់អ្នកមិនគ្រប់គ្រាន់ទេ។ សូមចុច "បន្ថែមលុយ $100" សិន!');
      return;
    }

    // Deduct student balance
    const updatedStudentBalance = currentUser.balance - checkoutCourse.price;
    setCurrentUser((prev) => ({
      ...prev,
      balance: updatedStudentBalance,
    }));

    // If course is premium, credit instructor balance
    if (checkoutCourse.price > 0) {
      setInstructorUser((prev) => ({
        ...prev,
        balance: prev.balance + checkoutCourse.price,
      }));
    }

    // Register enrollment
    const newEnrollment: Enrollment = {
      courseId: checkoutCourse.id,
      completedLessons: [],
      enrolledAt: new Date().toISOString(),
    };
    setEnrollments((prev) => [...prev, newEnrollment]);

    // Register transactional ledgers
    const txIdBase = `tx-${String(Date.now())}`;
    const studentTx: Transaction = {
      id: `${txIdBase}-buy`,
      courseId: checkoutCourse.id,
      courseTitle: checkoutCourse.title,
      amount: checkoutCourse.price,
      senderName: currentUser.name,
      date: new Date().toISOString(),
      type: 'purchase',
    };
    const instructorTx: Transaction = {
      id: `${txIdBase}-earn`,
      courseId: checkoutCourse.id,
      courseTitle: checkoutCourse.title,
      amount: checkoutCourse.price,
      senderName: currentUser.name,
      date: new Date().toISOString(),
      type: 'earning',
    };
    setTransactions((prev) => [...prev, studentTx, instructorTx]);

    // Increment course studentsCount
    setCourses(
      courses.map((c) => {
        if (c.id === checkoutCourse.id) {
          return { ...c, studentsCount: c.studentsCount + 1 };
        }
        return c;
      })
    );

    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutCourse(null);
      setCheckoutSuccess(false);
      setActiveTab('my-learning');
    }, 1500);
  };

  // Progress study trigger (Toggle Lesson Completed)
  const handleToggleLesson = (courseId: string, lessonId: string) => {
    setEnrollments(
      enrollments.map((en) => {
        if (en.courseId === courseId) {
          const isCompleted = en.completedLessons.includes(lessonId);
          const updated = isCompleted
            ? en.completedLessons.filter((id) => id !== lessonId)
            : [...en.completedLessons, lessonId];
          return { ...en, completedLessons: updated };
        }
        return en;
      })
    );
  };

  const handleNavigateToChat = (courseId: string) => {
    setSelectedCourse(null);
    setActiveTab('chat');
  };

  // Add customized Course (from Instructor dashboard)
  const handlePublishNewCourse = (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
  };

  // Submit direct chat msg
  const handleSendChatMessage = (
    courseId: string,
    content: string,
    senderId: string,
    senderName: string
  ) => {
    const newMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      courseId,
      senderId,
      senderName,
      content,
      timestamp: new Date().toISOString(),
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  // Add Student review
  const handleAddReview = (comment: string, rating: number) => {
    if (!selectedCourse) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      courseId: selectedCourse.id,
      studentName: currentUser.name,
      rating,
      comment,
      date: new Date().toLocaleDateString('kh-KH'),
    };

    setReviews((prev) => [newRev, ...prev]);
  };

  // Selected enrolled courses
  const enrolledCoursesList = courses.filter((c) =>
    enrollments.some((e) => e.courseId === c.id)
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* 1. Header Navigation elements */}
      <Navbar
        currentUser={currentUser.role === 'student' ? currentUser : instructorUser}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedCourse(null);
        }}
        onSwitchRole={handleSwitchRole}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categoriesList}
      />

      {/* 2. Main Tab Body Contents */}
      <main className="flex-1 pb-16">
        {selectedCourse ? (
          <CourseDetail
            course={selectedCourse}
            isEnrolled={enrollments.some((e) => e.courseId === selectedCourse.id)}
            onBack={() => setSelectedCourse(null)}
            onEnroll={handleEnrollBtn}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        ) : (
          <>
            {activeTab === 'marketplace' && (
              <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Bento Grid layout for Hero section & Highlights */}
                <div className="grid gap-6 md:grid-cols-4 mb-8">
                  {/* Card 1: Featured Course / Banner - Spans 2 cols */}
                  <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 border-none p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.05)] min-h-[260px]">
                    {/* visual shapes overlay */}
                    <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none">
                      <svg className="h-full w-full" viewBox="0 0 100 100" fill="currentColor">
                        <circle cx="80" cy="50" r="30" />
                      </svg>
                    </div>
                    <div className="relative z-10 text-left">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-[11px] font-bold text-white tracking-wide">
                        <Sparkles className="h-3 w-3 text-amber-300 animate-pulse" />
                        វិញ្ញាបនបត្រផ្លូវការ និងការរៀនទាក់ទាញ
                      </span>
                      <h2 className="mt-4 text-xl font-black md:text-3xl text-left leading-snug">
                        ស្វែងរកវគ្គសិក្សាអនឡាញ <br />
                        ប្រកបដោយទំនុកចិត្តជាមួយ <span className="text-yellow-300">SALA</span>
                      </h2>
                      <p className="mt-2 text-xs text-blue-100 leading-relaxed max-w-md font-sans">
                        បង្កើនជំនាញរបស់អ្នកជាមួយវេទិកាអេឡិចត្រូនិចដែលផ្តល់ជូនវគ្គសិក្សាពេញលេញ វិញ្ញាបនបត្រ និងការប្រឹក្សាសួរដេញដោលផ្ទាល់ជាមួយលោកគ្រូអ្នកគ្រូ។
                      </p>
                    </div>
                    <div className="mt-4 relative z-10 flex items-center gap-3">
                      <button 
                        onClick={() => setActiveTab(enrollments.length > 0 ? 'my-learning' : 'marketplace')}
                        className="rounded-xl bg-white text-blue-700 px-4 py-2 text-xs font-bold transition hover:bg-slate-100 cursor-pointer"
                      >
                        បន្តការសិក្សា
                      </button>
                      <span className="text-xs text-blue-100/90 hidden sm:inline">បញ្ចប់ 65% នៃវគ្គសិក្សាសកម្ម</span>
                    </div>
                  </div>

                  {/* Card 2: Wallet Test Cash Stats - Spans 1 col */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                        <span>💰</span> ចំណូលសរុបប្រចាំខែ
                      </div>
                      <div className="text-3xl font-black text-slate-800 tracking-tight mt-1 font-mono">
                        ${currentUser.balance.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-blue-500 font-bold mt-1">
                        +15% ធៀបនឹងខែមុន
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-[10px] text-slate-400 mb-2 leading-tight font-sans">ចុចខាងក្រោមដើម្បីបន្ថែមលុយសាកល្បង</p>
                      <button
                        onClick={handleAddFunds}
                        className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700 hover:scale-[1.01] active:scale-95 cursor-pointer shadow-xs"
                      >
                        + បន្ថែម $100 (Add Cash)
                      </button>
                    </div>
                  </div>

                  {/* Card 3: System Analytics & Reviews / Mini cards in bento - Spans 1 col */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                        <span>📜</span> វិញ្ញាបនបត្រថ្មីៗ
                      </div>
                      <div className="space-y-2">
                        <div className="text-left p-2 bg-slate-50/70 rounded-xl border border-slate-100">
                          <div className="text-[10px] font-bold text-slate-700">UX/UI Design Basics</div>
                          <div className="text-[9px] text-slate-400">បានចេញថ្ងៃនេះ</div>
                        </div>
                        <div className="text-left p-2 bg-slate-50/70 rounded-xl border border-slate-100">
                          <div className="text-[10px] font-bold text-slate-700">Full-stack Web Dev</div>
                          <div className="text-[9px] text-slate-400">បានចេញកាលពីម្សិលមិញ</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-left">
                      <button 
                        onClick={() => {
                          if (currentUser.role === 'student') {
                            setActiveTab('my-learning');
                          }
                        }}
                        className="text-[11px] font-bold text-blue-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        មើលទាំងអស់ <span>→</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mini statistics row matching bento layout */}
                <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-8">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">👥 សិស្សសរុប</div>
                    <div className="text-lg font-extrabold text-slate-800 mt-1">៤៥០ នាក់</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">⭐ ការវាយតម្លៃមធ្យម</div>
                    <div className="text-lg font-extrabold text-slate-800 mt-1">៤.៩ / ៥</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">📚 វគ្គសិក្សាទាំងអស់</div>
                    <div className="text-lg font-extrabold text-slate-800 mt-1">{courses.length} មុខវិជ្ជា</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">💬 សារផ្លាស់ប្តូរ</div>
                    <div className="text-lg font-extrabold text-slate-800 mt-1">{chatMessages.length} សារឆ្លងឆ្លើយ</div>
                  </div>
                </div>

                {/* Course Grid layout */}
                <h3 className="text-base font-extrabold text-slate-900 mb-6">
                  {selectedCategory === 'All' ? '🔥 វគ្គសិក្សាពេញនិយមទាំងអស់' : `📂 វគ្គសិក្សាក្នុងក្រុម៖ ${selectedCategory}`}
                </h3>

                {filteredCourses.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center">
                    <p className="text-sm text-slate-400">ស្វែងរកមិនឃើញវគ្គសិក្សាណាដែលត្រូវគ្នានឹងសំណួររបស់អ្នកឡើយ</p>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        isEnrolled={enrollments.some((e) => e.courseId === course.id)}
                        onSelect={(c) => setSelectedCourse(c)}
                        onEnroll={handleEnrollBtn}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'my-learning' && (
              <StudentDashboard
                enrolledCourses={enrolledCoursesList}
                enrollments={enrollments}
                onToggleLesson={handleToggleLesson}
                onNavigateToChat={handleNavigateToChat}
                studentName={currentUser.name}
              />
            )}

            {activeTab === 'instructor' && (
              <InstructorDashboard
                courses={courses}
                onAddCourse={handlePublishNewCourse}
                instructorName={instructorUser.name}
                instructorAvatar={instructorUser.avatar}
                transactions={transactions}
              />
            )}

            {activeTab === 'chat' && (
              <ChatSystem
                currentUser={currentUser.role === 'student' ? currentUser : instructorUser}
                courses={courses}
                chatMessages={chatMessages}
                onSendMessage={handleSendChatMessage}
              />
            )}
          </>
        )}
      </main>

      {/* 3. Checkout Secure Test payment Dialog Modal */}
      {checkoutCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur safety */}
          <div
            onClick={() => {
              if (!checkoutSuccess) setCheckoutCourse(null);
            }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          <div className="relative w-full max-w-md transform overflow-hidden rounded-3xl bg-white p-6 shadow-2xl transition-all border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            {/* Close button */}
            {!checkoutSuccess && (
              <button
                onClick={() => setCheckoutCourse(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            {checkoutSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-700 animate-bounce">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">🎉 ចុះឈ្មោះជោគជ័យ!</h3>
                <p className="text-xs text-slate-500">
                  អ្នកបានជាវវគ្គសិក្សា <strong>{checkoutCourse.title}</strong> រួចរាល់។ កំពុងនាំអ្នកទៅកាន់បន្ទប់សិក្សា...
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <ShoppingCart className="h-6 w-6" />
                </div>

                <div className="text-center">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">ប្រព័ន្ធគ្រប់គ្រងការទូទាត់សាកល្បង</h3>
                  <h4 className="mt-2 text-sm font-extrabold text-slate-900 leading-normal px-2">
                    {checkoutCourse.title}
                  </h4>
                </div>

                {/* Secure Price and user balance audit checks */}
                <div className="rounded-2xl bg-slate-50 p-4 space-y-2.5 text-xs text-slate-600">
                  <div className="flex justify-between items-center">
                    <span>តម្លៃវគ្គសិក្សា៖</span>
                    <strong className="font-mono text-slate-900 text-sm">${checkoutCourse.price}</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>កាបូបលុយរបស់អ្នក៖</span>
                    <strong className="font-mono text-slate-950 text-sm">${currentUser.balance.toFixed(2)}</strong>
                  </div>
                  <div className="h-px bg-slate-200"></div>
                  <div className="flex justify-between items-center font-bold">
                    <span>ទឹកប្រាក់ដែលនៅសល់៖</span>
                    <span
                      className={`font-mono ${
                        currentUser.balance >= checkoutCourse.price ? 'text-blue-700' : 'text-red-600'
                      }`}
                    >
                      ${(currentUser.balance - checkoutCourse.price).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Dynamic alert helper */}
                {currentUser.balance < checkoutCourse.price ? (
                  <div className="rounded-xl bg-red-50 p-3 text-xs text-red-800 text-left">
                    ⚠️ <strong>ខ្វះខាតទឹកប្រាក់៖</strong> ទឹកប្រាក់សាកល្បងរបស់អ្នកមិនគ្រប់គ្រាន់ទេ។ សូមចុចប៊ូតុងខាងក្រោមដើម្បីទទួលបាន $100 សិន!
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-400">
                     🔒 នេះជាការចុះឈ្មោះតាមរយៈគណនីសាកល្បង (Simulated Checkout) ដោយឥតគិតថ្លៃពិតប្រាកដ។
                  </p>
                )}

                {/* Button layout */}
                <div className="flex flex-col gap-2">
                  {currentUser.balance < checkoutCourse.price ? (
                    <button
                      onClick={handleAddFunds}
                      className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white hover:bg-slate-800 transition"
                    >
                      + ទទួលបានលុយសាកល្បង $100 ភ្លាមៗ
                    </button>
                  ) : (
                    <button
                      onClick={handleConfirmCheckout}
                      className="w-full rounded-xl bg-blue-600 py-3 text-xs font-extrabold text-white hover:bg-blue-700 hover:scale-[1.01] transition shadow-md shadow-blue-100"
                    >
                      បញ្ជាក់ការទូទាត់សាកល្បង (${checkoutCourse.price})
                    </button>
                  )}
                  <button
                    onClick={() => setCheckoutCourse(null)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    បោះបង់
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
