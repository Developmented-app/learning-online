import React, { useState } from 'react';
import { Star, ArrowLeft, BookOpen, Clock, Play, Send, CheckCircle2, Award, ChevronRight, MessageCircle } from 'lucide-react';
import { Course, Review } from '../types';

interface CourseDetailProps {
  course: Course;
  isEnrolled: boolean;
  onBack: () => void;
  onEnroll: (course: Course) => void;
  reviews: Review[];
  onAddReview: (comment: string, rating: number) => void;
}

export default function CourseDetail({
  course,
  isEnrolled,
  onBack,
  onEnroll,
  reviews,
  onAddReview,
}: CourseDetailProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'syllabus' | 'reviews'>('info');
  const [openModuleIndex, setOpenModuleIndex] = useState<number>(0);
  
  // Review inputs
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Stats
  const courseReviews = reviews.filter((r) => r.courseId === course.id);
  const totalLessons = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    onAddReview(newComment, newRating);
    setNewComment('');
    setNewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>ត្រឡប់ទៅវគ្គសិក្សាទាំងអស់</span>
      </button>

      {/* Main Grid Banner Layout */}
      <div className="grid gap-8 md:grid-cols-3">
        {/* Left 2 Columns: Main Details */}
        <div className="md:col-span-2">
          <span className="inline-block rounded-md bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 mb-3">
            {course.category}
          </span>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl lg:text-3xl leading-snug">
            {course.title}
          </h1>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            {course.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs border-b border-slate-100 pb-6">
            <div className="flex items-center gap-2">
              <img
                src={course.instructorAvatar}
                alt={course.instructorName}
                className="h-9 w-9 rounded-full object-cover"
              />
              <div>
                <span className="block text-[10px] text-slate-400">គ្រូបង្រៀន</span>
                <span className="font-semibold text-slate-700">{course.instructorName}</span>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-100"></div>

            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="h-4 w-4 fill-amber-500" />
              <span>{course.rating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({courseReviews.length} ការវាយតម្លៃ)</span>
            </div>

            <div className="h-8 w-px bg-slate-100"></div>

            <div className="flex items-center gap-1.5 text-slate-500">
              <BookOpen className="h-4 w-4" />
              <span>{totalLessons} មេរៀន</span>
            </div>

            <div className="h-8 w-px bg-slate-100"></div>

            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700 uppercase tracking-wider text-[10px] font-bold">
              {course.level}
            </span>
          </div>

          {/* Navigation Tab links */}
          <div className="mt-6 flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('info')}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'info'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              ព័ត៌មានលម្អិត (Details)
            </button>
            <button
              onClick={() => setActiveTab('syllabus')}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'syllabus'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              កម្មវិធីសិក្សា ({totalLessons} មេរៀន)
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'reviews'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              មតិយោបល់ ({courseReviews.length})
            </button>
          </div>

          {/* Tab Contents */}
          <div className="mt-6">
            {activeTab === 'info' && (
              <div className="prose prose-slate max-w-none">
                <h3 className="text-base font-bold text-slate-800 mb-3">ការពិពណ៌នាអំពីវគ្គសិក្សា</h3>
                <div className="whitespace-pre-line text-sm text-slate-600 leading-relaxed font-sans">
                  {course.description}
                </div>
              </div>
            )}

            {activeTab === 'syllabus' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-800 mb-1">មេរៀននីមួយៗក្នុងថ្នាក់សិក្សា</h3>
                <p className="text-xs text-slate-400 mb-4">ចុចលើផ្នែកនីមួយៗដើម្បីមើលមេរៀនលម្អិត</p>

                {course.modules.map((module, mIdx) => (
                  <div
                    key={module.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <button
                      onClick={() => setOpenModuleIndex(openModuleIndex === mIdx ? -1 : mIdx)}
                      className="flex w-full items-center justify-between bg-slate-50/50 px-4 py-3.5 text-left transition hover:bg-slate-50"
                    >
                      <span className="font-semibold text-sm text-slate-800">{module.title}</span>
                      <span className="text-xs text-slate-400 font-mono">
                        {module.lessons.length} មេរៀន
                      </span>
                    </button>

                    {openModuleIndex === mIdx && (
                      <div className="divide-y divide-slate-100 border-t border-slate-100">
                        {module.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between px-5 py-3 text-xs text-slate-600 hover:bg-slate-50/50 transition"
                          >
                            <div className="flex items-center gap-2 text-slate-700">
                              <Play className="h-3.5 w-3.5 text-slate-400 fill-slate-100 shrink-0" />
                              <span className="font-medium text-[13px]">{lesson.title}</span>
                            </div>
                            <span className="font-mono text-[11px] text-slate-400 shrink-0">
                              {lesson.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Score Summary Banner */}
                <div className="flex flex-col items-center gap-4 rounded-2xl bg-slate-50 p-6 sm:flex-row sm:justify-around">
                  <div className="text-center">
                    <span className="block font-mono text-4xl font-extrabold text-slate-900">
                      {course.rating.toFixed(1)}
                    </span>
                    <div className="mt-1 flex justify-center gap-0.5 text-amber-500">
                      <Star className="h-4 w-4 fill-amber-500" />
                      <Star className="h-4 w-4 fill-amber-500" />
                      <Star className="h-4 w-4 fill-amber-500" />
                      <Star className="h-4 w-4 fill-amber-500" />
                      <Star className="h-4 w-4 fill-amber-500" />
                    </div>
                    <span className="mt-1 block text-xs text-slate-400">ពិន្ទុសរុបវគ្គសិក្សា</span>
                  </div>

                  <div className="h-px w-full bg-slate-200 sm:h-12 sm:w-px"></div>

                  <div className="flex-1 max-w-xs space-y-1.5 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-10 text-right font-medium">5 ផ្កាយ</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full w-[85%] rounded-full bg-amber-500"></div>
                      </div>
                      <span className="w-8 text-right font-semibold">85%</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-10 text-right font-medium">4 ផ្កាយ</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full w-[10%] rounded-full bg-amber-400"></div>
                      </div>
                      <span className="w-8 text-right font-semibold">10%</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-10 text-right font-medium">3 ផ្កាយ</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full w-[5%] rounded-full bg-amber-400"></div>
                      </div>
                      <span className="w-8 text-right font-semibold">5%</span>
                    </div>
                  </div>
                </div>

                {/* Submit New Review Form if Enrolled */}
                {isEnrolled ? (
                  <form
                    onSubmit={handleSubmitReview}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <h4 className="mb-3 text-sm font-bold text-slate-800">
                      សរសេរការវាយតម្លៃរបស់អ្នក (Write a Review)
                    </h4>

                    {reviewSuccess && (
                      <div className="mb-4 flex items-center gap-2 rounded-lg bg-blue-50 p-2.5 text-xs font-semibold text-blue-800 ring-1 ring-blue-100">
                        <CheckCircle2 className="h-4 w-4 text-blue-600" />
                        <span>ការវាយតម្លៃរបស់អ្នកត្រូវបានបញ្ចូលដោយជោគជ័យ!</span>
                      </div>
                    )}

                    <div className="mb-4 flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-medium">ការផ្តល់ពិន្ទុ៖</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((stars) => (
                          <button
                            key={stars}
                            type="button"
                            onClick={() => setNewRating(stars)}
                            className="text-amber-400 hover:scale-110 transition"
                          >
                            <Star
                              className={`h-5 w-5 ${
                                stars <= newRating ? 'fill-amber-400' : 'text-slate-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="សរសេរចំណាប់អារម្មណ៍របស់អ្នកទីនេះ..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-hidden focus:border-blue-500 focus:bg-white"
                        required
                      />
                      <button
                        type="submit"
                        className="flex items-center justify-center rounded-lg bg-blue-600 px-4 text-xs font-bold text-white hover:bg-blue-700 transition"
                      >
                        <Send className="h-3.5 w-3.5 mr-1" />
                        បញ្ជូន
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-xl bg-amber-50/50 p-4 border border-amber-100 text-center">
                    <p className="text-xs text-amber-800">
                      🔐 លោកអ្នកត្រូវតែចុះឈ្មោះរៀនវគ្គសិក្សានេះជាមុនសិន ដើម្បីអាចបញ្ចេញមតិយោបល់បាន។
                    </p>
                  </div>
                )}

                {/* Review posts list */}
                <div className="space-y-4">
                  {courseReviews.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">មិនទាន់មានមតិយោបល់ណាមួយឡើយ</p>
                  ) : (
                    courseReviews.map((review) => (
                      <div
                        key={review.id}
                        className="rounded-xl border border-slate-100 bg-white p-4 shadow-2xs"
                      >
                        <div className="flex items-center justify-between pb-2">
                          <span className="text-xs font-bold text-slate-800">{review.studentName}</span>
                          <span className="font-mono text-[10px] text-slate-400">{review.date}</span>
                        </div>
                        <div className="mb-1 bg-amber-50 max-w-fit px-1.5 py-0.5 rounded flex items-center gap-0.5 text-xs text-amber-500">
                          <Star className="h-3 w-3 fill-amber-500" />
                          <span className="font-bold text-[10px]">{review.rating}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 text-left font-sans">
                          {review.comment}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: Checkout Sidebar and Summary Widget */}
        <div>
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {/* Short preview image wrapper */}
            <div className="relative aspect-video bg-slate-100">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-3xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                  <Play className="h-5 w-5 fill-slate-900 ml-0.5" />
                </div>
              </div>
            </div>

            {/* Price and buying actions */}
            <div className="p-6">
              <span className="text-xs text-slate-400">តម្លៃសរុបវគ្គសិក្សា៖</span>
              <div className="mb-4 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-black text-slate-900">
                  {course.price === 0 ? 'Free' : `$${course.price}`}
                </span>
                {course.price > 0 && (
                  <span className="text-xs text-slate-400 line-through font-mono">$99.99</span>
                )}
              </div>

              {isEnrolled ? (
                <div className="space-y-3">
                  <div className="rounded-lg bg-blue-50 px-4 py-2.5 text-center text-xs font-bold text-blue-800 ring-1 ring-blue-200 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>អ្នកបានចុះឈ្មោះក្នុងវគ្គសិក្សានេះរួចរាល់</span>
                  </div>
                  <button
                    onClick={onBack}
                    className="w-full rounded-xl bg-slate-900 py-3 text-center text-xs font-bold text-white hover:bg-slate-800 transition"
                  >
                    ទៅកាន់ថ្នាក់រៀន (Go to Class)
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onEnroll(course)}
                  className="w-full rounded-xl bg-blue-600 py-3 text-center text-xs font-extrabold text-white shadow-md shadow-blue-100 hover:bg-blue-700 hover:shadow-none transition animate-pulse"
                >
                  ទិញវគ្គសិក្សាឥឡូវនេះ (Buy Now)
                </button>
              )}

              {/* Guarantees list */}
              <div className="mt-6 border-t border-slate-100 pt-6 space-y-3">
                <h5 className="text-[11px] font-bold text-slate-800 tracking-wider uppercase">ការធានា និងលក្ខខណ្ឌ៖</h5>
                <ul className="space-y-2 text-xs text-slate-500">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>ទទួលបានវិញ្ញាបនបត្រ (Academic Certificate)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>សួរសំណួរផ្ទាល់ទៅកាន់គ្រូ (Direct Instructor Chat)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>មើលសារឡើងវិញ និងឯកសាររៀនចំហរពេញមួយជីវិត</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
