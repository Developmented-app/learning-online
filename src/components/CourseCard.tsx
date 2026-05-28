import React from 'react';
import { Star, Clock, BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  isEnrolled: boolean;
  onSelect: (course: Course) => void;
  onEnroll: (course: Course) => void;
}

export default function CourseCard({ course, isEnrolled, onSelect, onEnroll }: CourseCardProps) {
  // Calculate total lessons and durations
  const totalLessons = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,23,42,0.04)] hover:border-slate-300">
      {/* Course Image & Badge */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-50">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-102"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-md bg-slate-900/80 px-2 py-1 text-[10px] font-bold text-white uppercase backdrop-blur-xs">
            {course.level === 'Beginner' ? 'មធ្យមទាប' : course.level === 'Intermediate' ? 'មធ្យម' : course.level === 'Advanced' ? 'កម្រងខ្ពស់' : 'គ្រប់កម្រិត'}
          </span>
          {isEnrolled && (
            <span className="rounded-md bg-blue-600 px-2 py-1 text-[10px] font-bold text-white shadow-xs">
              បានចុះឈ្មោះរៀនរួច
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium text-white tracking-widest uppercase">
          {course.category.split(' ')[0]}
        </div>
      </div>

      {/* Course Info */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-1.5">
          {/* Rating */}
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-3.5 w-3.5 fill-amber-500" />
            <span className="font-mono text-xs font-bold">{course.rating.toFixed(1)}</span>
          </div>
          <span className="text-[11px] text-slate-400">({course.reviewsCount} នាក់)</span>
          <span className="text-slate-200">•</span>
          <span className="text-[11px] text-slate-400">{course.studentsCount} សិស្សបានរៀន</span>
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelect(course)}
          className="mb-2 line-clamp-2 cursor-pointer text-sm font-bold text-slate-900 leading-relaxed hover:text-blue-600 transition"
        >
          {course.title}
        </h3>

        {/* Short Description */}
        <p className="mb-4 line-clamp-2 text-xs text-slate-500 leading-relaxed">
          {course.shortDescription}
        </p>

        {/* Instructor */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-4">
          <div className="flex items-center gap-2">
            <img
              src={course.instructorAvatar}
              alt={course.instructorName}
              className="h-7 w-7 rounded-full object-cover"
            />
            <span className="text-[11px] font-semibold text-slate-600">
              {course.instructorName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{totalLessons} មេរៀន</span>
          </div>
        </div>
      </div>

      {/* Buy Button/Review details container */}
      <div className="flex items-center justify-between bg-slate-50/40 border-t border-slate-150 p-4">
        <div>
          <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wide">តម្លៃវគ្គសិក្សា</span>
          <span className="font-mono text-base font-bold text-blue-600">
            {course.price === 0 ? 'ឥតគិតថ្លៃ (Free)' : `$${course.price}`}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onSelect(course)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition"
          >
            ព័ត៌មានលម្អិត
          </button>
          
          {isEnrolled ? (
            <button
              onClick={() => onSelect(course)}
              className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition shadow-xs cursor-pointer"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              ចូលរៀន
            </button>
          ) : (
            <button
              onClick={() => onEnroll(course)}
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
            >
              ទិញវគ្គសិក្សា
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
