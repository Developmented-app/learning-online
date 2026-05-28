import React, { useState } from 'react';
import { CheckCircle2, Circle, BookOpen, Award, Play, ArrowRight, MessageSquare, Flame } from 'lucide-react';
import { Course, Enrollment } from '../types';
import CertificateGenerator from './CertificateGenerator';

interface StudentDashboardProps {
  enrolledCourses: Course[];
  enrollments: Enrollment[];
  onToggleLesson: (courseId: string, lessonId: string) => void;
  onNavigateToChat: (courseId: string) => void;
  studentName: string;
}

export default function StudentDashboard({
  enrolledCourses,
  enrollments,
  onToggleLesson,
  onNavigateToChat,
  studentName,
}: StudentDashboardProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(
    enrolledCourses.length > 0 ? enrolledCourses[0].id : null
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);

  // Active course setup
  const activeCourse = enrolledCourses.find((c) => c.id === selectedCourseId) || enrolledCourses[0];
  const activeEnrollment = enrollments.find((e) => e.courseId === activeCourse?.id);

  // Auto pick first lesson if none selected
  React.useEffect(() => {
    if (activeCourse && !activeLessonId) {
      const firstLesson = activeCourse.modules[0]?.lessons[0]?.id;
      if (firstLesson) setActiveLessonId(firstLesson);
    }
  }, [selectedCourseId, activeCourse, activeLessonId]);

  if (enrolledCourses.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-4">
          <BookOpen className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">អ្នកមិនទាន់មានវគ្គសិក្សានៅឡើយទេ</h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
          សូមចូលទៅកាន់ទំព័រ "វគ្គសិក្សាទាំងអស់" ដើម្បីជ្រើសរើស និងចុះឈ្មោះរៀនវគ្គសិក្សាដំបូងរបស់អ្នកឥតគិតថ្លៃ ឬជាមួយតម្លៃពិសេស!
        </p>
      </div>
    );
  }

  // Find active module and lesson
  let activeLesson = null;
  if (activeCourse) {
    for (const mod of activeCourse.modules) {
      const found = mod.lessons.find((l) => l.id === activeLessonId);
      if (found) {
        activeLesson = found;
        break;
      }
    }
  }

  // Calculate percentage progress
  const totalLessonsCount = activeCourse?.modules.reduce((sum, mod) => sum + mod.lessons.length, 0) || 0;
  const completedCount = activeEnrollment?.completedLessons.length || 0;
  const progressPercent = totalLessonsCount > 0 ? Math.round((completedCount / totalLessonsCount) * 100) : 0;
  const isCourseCompleted = progressPercent === 100;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Banner introducing student & study panel */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl bg-slate-900 p-6 text-white md:flex-row md:items-center">
        <div>
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">បន្ទប់សិក្សាអេឡិចត្រូនិច (E-Classroom)</span>
          <h1 className="text-lg font-bold sm:text-2xl mt-1">ទំព័រសិក្សារបស់៖ {studentName}</h1>
          <p className="mt-1 text-xs text-slate-300">
            បន្តសិក្សាបន្ថែមទៀតដើម្បីទទួលបានវិញ្ញាបនបត្របញ្ចប់ការសិក្សាជាផ្លូវការរបស់អ្នក!
          </p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs">
            <Flame className="h-4 w-4 text-orange-400 fill-orange-400 animate-bounce" />
            <span>កំពុងសិក្សា៖ <strong>{enrolledCourses.length} វគ្គសិក្សា</strong></span>
          </div>
        </div>
      </div>

      {/* Main Study Grid */}
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Left column: My purchased courses list */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">វគ្គសិក្សារបស់ខ្ញុំ៖</h2>
          <div className="space-y-2">
            {enrolledCourses.map((course) => {
              const currentEnroll = enrollments.find((e) => e.courseId === course.id);
              const totalLess = course.modules.reduce((sm, md) => sm + md.lessons.length, 0);
              const compLess = currentEnroll?.completedLessons.length || 0;
              const pct = totalLess > 0 ? Math.round((compLess / totalLess) * 100) : 0;

              return (
                <button
                  key={course.id}
                  onClick={() => {
                    setSelectedCourseId(course.id);
                    setActiveLessonId(null);
                    setShowCertificate(false);
                  }}
                  className={`w-full rounded-2xl border p-3.5 text-left transition duration-200 select-none ${
                    selectedCourseId === course.id
                      ? 'border-blue-500 bg-blue-50/50 text-blue-950 shadow-xs ring-1 ring-blue-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <h3 className="line-clamp-2 text-xs font-bold leading-normal">{course.title}</h3>
                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500 font-sans">
                    <span>{pct}% បានបញ្ចប់</span>
                    <span className="font-semibold">
                      {compLess}/{totalLess} មេរៀន
                    </span>
                  </div>
                  {/* Progress bar info */}
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center column: Active Study panel */}
        <div className="lg:col-span-3">
          {activeCourse && (
            <div className="grid gap-8 md:grid-cols-3">
              {/* Central Study contents */}
              <div className="md:col-span-2 space-y-6">
                {/* 1. Video Player Simulation Mockup */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm relative pr-2">
                  <div className="aspect-video w-full relative flex flex-col justify-between p-6 overflow-hidden">
                    {/* Background visual graphics */}
                    <div className="absolute inset-0 bg-slate-900 opacity-60"></div>
                    <div className="absolute inset-0 bg-radial-gradient from-blue-500/20 to-transparent"></div>

                    {/* Top bar info inside mockup */}
                    <div className="relative z-10 flex justify-between items-center text-[10px] bg-slate-950/40 p-2 rounded-lg text-slate-300 backdrop-blur-xs font-mono">
                      <span>🎥 វីដេអូបង្រៀនអេឡិចត្រូនិច - {activeLesson?.title.split(' ')[0] || 'មេរៀន'}</span>
                      <span className="text-blue-400">Streaming HD 1080p</span>
                    </div>

                    {/* Central Play button */}
                    <div className="relative z-10 flex flex-col items-center justify-center my-auto cursor-pointer group">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white transition-transform group-hover:scale-110 shadow-lg shadow-blue-500/20">
                        <Play className="h-7 w-7 fill-white ml-1" />
                      </div>
                      <span className="mt-3 text-[11px] font-semibold tracking-wider text-slate-300 group-hover:text-white uppercase">
                        ចុចដើម្បីលេងវីដេអូមេរៀន ({activeLesson?.duration})
                      </span>
                    </div>

                    {/* Bottom controls overlay */}
                    <div className="relative z-10 flex justify-between items-center bg-slate-950/60 p-2.5 rounded-lg text-xs leading-none">
                      <div className="flex gap-2 text-slate-300 items-center">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span className="truncate max-w-[200px]">{activeLesson?.title}</span>
                      </div>
                      <span className="font-mono text-slate-400 text-[10px]">{activeLesson?.duration}</span>
                    </div>
                  </div>
                </div>

                {/* 2. Lecture Content Text */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900">
                      🗒️ ខ្លឹមសារមេរៀន និងកិច្ចការ (Lecture Notes)
                    </h3>
                    <button
                      onClick={() => onToggleLesson(activeCourse.id, activeLessonId || '')}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition select-none ${
                        activeEnrollment?.completedLessons.includes(activeLessonId || '')
                          ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 ring-1 ring-blue-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {activeEnrollment?.completedLessons.includes(activeLessonId || '')
                          ? 'បានរៀនរួចរាល់'
                          : 'សម្គាល់ថាបានរៀន (Mark Complete)'}
                      </span>
                    </button>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-bold text-xs text-slate-800 mb-2">{activeLesson?.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans mt-2 whitespace-pre-wrap bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                      {activeLesson?.content || 'មិនទាន់មានខ្លឹមសារលម្អិតនាពេលនេះទេ។'}
                    </p>
                  </div>

                  {/* Redirection to direct chat for questions */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 bg-gradient-to-r from-blue-50/20 to-indigo-50/20 rounded-xl p-3.5 border border-blue-100/50">
                    <div className="flex items-center gap-2.5 text-left">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs text-slate-800">មានចម្ងល់មេរៀននេះមែនទេ?</h5>
                        <p className="text-[10px] text-slate-500">ផ្ញើសំណួររបស់អ្នកទៅកាន់គ្រូផ្ទាល់បានភ្លាមៗ</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigateToChat(activeCourse.id)}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition"
                    >
                      ជជែកជាមួយគ្រូ (Chat)
                    </button>
                  </div>
                </div>

                {/* 3. Certificate Banner Award when 100% completed */}
                {isCourseCompleted && (
                  <div className="rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/40 p-6 text-center shadow-xs">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-700 mb-3">
                      <Award className="h-7 w-7" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900">✨ អបអរសាទរ! អ្នកបានបញ្ចប់វគ្គសិក្សានេះ ១០០%</h4>
                    <p className="mt-1 text-xs text-slate-500">
                      អ្នកបានបញ្ចប់គ្រប់មេរៀនរួមទាំងកិច្ចការទាំងអស់របស់វគ្គសិក្សា{' '}
                      <strong>{activeCourse.title}</strong> រួចរាល់ហើយ។
                    </p>
                    <button
                      onClick={() => setShowCertificate(true)}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 transition shadow-sm"
                    >
                      <Award className="h-4 w-4 text-blue-500" />
                      មើលវិញ្ញាបនបត្របញ្ចប់ការសិក្សា
                    </button>
                    
                    {showCertificate && (
                      <div className="mt-6 border-t border-slate-200/50 pt-6">
                        <CertificateGenerator
                          studentName={studentName}
                          courseTitle={activeCourse.title}
                          instructorName={activeCourse.instructorName}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Course Lessons/Modules study outline right tab column */}
              <div className="md:col-span-1 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">មេរៀននីមួយៗ (Syllabus)</h3>
                
                <div className="space-y-3.5">
                  {activeCourse.modules.map((module) => (
                    <div key={module.id} className="space-y-1.5">
                      <div className="bg-slate-100/70 p-2.5 rounded-lg border border-slate-200/50">
                        <span className="block text-[10px] font-bold text-slate-700 leading-normal">{module.title}</span>
                      </div>
                      
                      <div className="space-y-1 pl-2">
                        {module.lessons.map((lesson) => {
                          const isFinished = activeEnrollment?.completedLessons.includes(lesson.id) || false;
                          const isActive = activeLessonId === lesson.id;

                          return (
                            <button
                              key={lesson.id}
                              onClick={() => {
                                setActiveLessonId(lesson.id);
                                setShowCertificate(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition select-none ${
                                isActive
                                  ? 'bg-slate-900 text-white font-medium'
                                  : 'text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate pr-2">
                                <span className="shrink-0">
                                  {isFinished ? (
                                    <CheckCircle2 className={`h-3.5 w-3.5 ${isActive ? 'text-blue-400' : 'text-blue-600'}`} />
                                  ) : (
                                    <Circle className="h-3.5 w-3.5 text-slate-300" />
                                  )}
                                </span>
                                <span className="truncate">{lesson.title}</span>
                              </div>
                              <span className="font-mono text-[9px] text-slate-400 shrink-0">
                                {lesson.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
