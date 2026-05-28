import React, { useState } from 'react';
import { PlusCircle, DollarSign, Users, BookOpen, Plus, Trash2, CheckCircle2, ListPlus } from 'lucide-react';
import { Course, CourseModule, Lesson } from '../types';

interface InstructorDashboardProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  instructorName: string;
  instructorAvatar: string;
  transactions: any[];
}

export default function InstructorDashboard({
  courses,
  onAddCourse,
  instructorName,
  instructorAvatar,
  transactions,
}: InstructorDashboardProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Course Form inputs
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('អភិវឌ្ឍន៍វេបសាយ (Web Development)');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'>('All Levels');
  const [price, setPrice] = useState('19.99');
  const [shortDesc, setShortDesc] = useState('');
  const [desc, setDesc] = useState('');
  const [thumbnail, setThumbnail] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80');

  // New modules / lessons layout structure inside creation form
  const [moduleTitle, setModuleTitle] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDuration, setLessonDuration] = useState('10:00');
  const [lessonContent, setLessonContent] = useState('');

  // Temp local list during course design
  const [tempModules, setTempModules] = useState<CourseModule[]>([
    {
      id: 'm-temp-1',
      title: 'មេរៀនទី១៖ មូលដ្ឋានគ្រឹះដំបូងបង្អស់',
      lessons: [
        {
          id: 'l-temp-1',
          title: '១.១ ការណែនាំ និងស្វាគមន៍សិស្សថ្មី',
          duration: '05:30',
          content: 'សូមស្វាគមន៍អ្នកសិក្សាទាំងអស់មកកាន់ថ្នាក់រៀនដ៏អស្ចារ្យរបស់យើង! ក្នុងវគ្គនេះយើងនឹងទទួលបានចំណេះដឹងជាច្រើន!'
        }
      ]
    }
  ]);

  // Handle adding a temp module
  const handleAddTempModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleTitle.trim()) return;

    const newMod: CourseModule = {
      id: `m-temp-${Date.now()}`,
      title: moduleTitle,
      lessons: [],
    };
    setTempModules([...tempModules, newMod]);
    setModuleTitle('');
  };

  // Handle adding a lesson to a specific temp module
  const handleAddTempLesson = (moduleId: string) => {
    if (!lessonTitle.trim()) return;

    const newLesson: Lesson = {
      id: `l-temp-${Date.now()}`,
      title: lessonTitle,
      duration: lessonDuration,
      content: lessonContent || 'មេកូដកិច្ចការ និងសំណួរចម្លើយសម្រាប់ថ្នាក់រៀន។',
    };

    setTempModules(
      tempModules.map((m) => {
        if (m.id === moduleId) {
          return { ...m, lessons: [...m.lessons, newLesson] };
        }
        return m;
      })
    );
    setLessonTitle('');
    setLessonDuration('10:00');
    setLessonContent('');
  };

  // Handle submitting the whole course
  const handleSubmitCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDesc.trim()) return;

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title,
      shortDescription: shortDesc,
      description: desc || shortDesc,
      instructorId: 'inst-1', // Default instructor
      instructorName,
      instructorAvatar,
      category,
      level,
      price: parseFloat(price) || 0,
      rating: 5.0,
      reviewsCount: 0,
      thumbnail,
      modules: tempModules,
      studentsCount: 0,
      isPublished: true,
      createdAt: new Date().toISOString(),
    };

    onAddCourse(newCourse);

    // Reset Form
    setTitle('');
    setShortDesc('');
    setDesc('');
    setTempModules([
      {
        id: 'm-temp-1',
        title: 'មេរៀនទី១៖ មូលដ្ឋានគ្រឹះដំបូងបង្អស់',
        lessons: [
          {
            id: 'l-temp-1',
            title: '១.១ ការណែនាំ និងស្វាគមន៍សិស្សថ្មី',
            duration: '05:30',
            content: 'សូមស្វាគមន៍អ្នកសិក្សាទាំងអស់មកកាន់ថ្នាក់រៀនដ៏អស្ចារ្យរបស់យើង!'
          }
        ]
      }
    ]);
    setShowCreateForm(false);
    setSuccessMsg('✅ បង្កើត និងដាក់លក់វគ្គសិក្សាថ្មីដោយជោគជ័យ!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Stats
  const instructorCourses = courses.filter((c) => c.instructorId === 'inst-1');
  const instructorSales = transactions.filter((t) => t.type === 'earning');
  const totalEarnings = instructorSales.reduce((sm, sale) => sm + sale.amount, 0);
  const totalStudents = instructorCourses.reduce((sm, c) => sm + c.studentsCount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Welcome Title */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">គ្រប់គ្រងវគ្គសិក្សារបស់គ្រូ</h1>
          <p className="text-xs text-slate-500">
            បង្កើតវគ្គសិក្សាថ្មីៗ កែសម្រួលមេរៀន និងពិនិត្យមើលរបាយការណ៍លក់បានយ៉ាងងាយស្រួល។
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition shadow-xs cursor-pointer"
        >
          <PlusCircle className="h-4 w-4 text-blue-500" />
          <span>{showCreateForm ? 'បិទការបង្កើតវគ្គសិក្សា' : 'បង្កើតវគ្គសិក្សាថ្មី'}</span>
        </button>
      </div>

      {successMsg && (
        <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-blue-50 p-4 text-xs font-semibold text-blue-800 ring-1 ring-blue-200">
          <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Stats Widgets Grid */}
      {!showCreateForm && (
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {/* Stat 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] flex items-center justify-between">
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">ចំណូលសរុប (Total Revenue)</span>
              <span className="mt-1 block font-mono text-2xl font-black text-slate-900">
                ${totalEarnings.toFixed(2)}
              </span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <DollarSign className="h-6 w-6" />
            </div>
          </div>

          {/* Stat 2 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-2xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">វគ្គសិក្សាបានផ្សាយ (Published Courses)</span>
              <span className="mt-1 block font-mono text-2xl font-black text-slate-900">
                {instructorCourses.length} វគ្គសិក្សា
              </span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <BookOpen className="h-6 w-6" />
            </div>
          </div>

          {/* Stat 3 */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-2xs flex items-center justify-between">
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">សិស្សចុះឈ្មោះរៀន (Total Enrolled)</span>
              <span className="mt-1 block font-mono text-2xl font-black text-slate-900">
                {totalStudents + instructorSales.length} នាក់
              </span>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
              <Users className="h-6 w-6" />
            </div>
          </div>
        </div>
      )}

      {/* Conditionally reveal course creation form */}
      {showCreateForm ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="border-b border-slate-100 pb-5 mb-6">
            <h3 className="text-base font-bold text-slate-900">📝 បំពេញព័ត៌មានលម្អិតនៃវគ្គសិក្សាថ្មី</h3>
            <p className="text-xs text-slate-400">សូមបំពេញគ្រប់លក្ខខណ្ឌខាងក្រោមសម្រាប់ការដាក់លក់ផ្លូវការ</p>
          </div>

          <form onSubmit={handleSubmitCourse} className="space-y-6">
            {/* Row 1: Course Title and Category */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">ចំណងជើងវគ្គសិក្សា (Course Title)*</label>
                <input
                  type="text"
                  required
                  placeholder="ឧ. មូលដ្ឋានគ្រឹះ Photoshop..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">ប្រភេទមុខវិជ្ជា (Category)</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs focus:border-blue-500 focus:bg-white"
                >
                  <option>អភិវឌ្ឍន៍វេបសាយ (Web Development)</option>
                  <option>រចនាប្លង់ (Graphic Design)</option>
                  <option>ភាសាបរទេស (Language)</option>
                  <option>ជំនួញ & ទីផ្សារ (Business & Marketing)</option>
                </select>
              </div>
            </div>

            {/* Row 2: Level, Price and Thumbnail */}
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">កម្រិតវគ្គសិក្សា (Level)</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs focus:border-blue-500 focus:bg-white"
                >
                  <option value="Beginner">មធ្យមទាប (Beginner)</option>
                  <option value="Intermediate">មធ្យម (Intermediate)</option>
                  <option value="Advanced">កម្រិតខ្ពស់ (Advanced)</option>
                  <option value="All Levels">គ្រប់កម្រិត (All Levels)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">តម្លៃលក់វគ្គសិក្សា (Price USD)*</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="ឧ. 29.99"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-hidden font-mono focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">គ្របគំនូររូបភាព (Thumbnail Image URL)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Row 3: Descriptions */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">សេចក្តីសង្ខេប (Short Description)*</label>
                <input
                  type="text"
                  required
                  placeholder="សរសេរណែនាំត្រួសៗពី ២ ទៅ ៣ ឃ្លា..."
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">ខ្លឹមសារពិពណ៌នាលម្អិត (Full Description)</label>
                <textarea
                  rows={4}
                  placeholder="រៀបរាប់ព័ត៌មានលម្អិត និងអត្ថប្រយោជន៍ដែលសិស្សទទួលបាន..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:bg-white font-sans"
                />
              </div>
            </div>

            {/* Dynamic Syllabus Builder sections */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-700 mb-4">
                <ListPlus className="h-4 w-4 text-blue-600" />
                <span>បង្កើតកម្មវិធីសិក្សាលម្អិត (Syllabus Course modules)*</span>
              </h4>

              {/* Existing Modules in Temp Course list */}
              <div className="space-y-4 mb-6">
                {tempModules.map((m, mIdx) => (
                  <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <span className="text-xs font-extrabold text-slate-800">{m.title}</span>
                      <button
                        type="button"
                        onClick={() => setTempModules(tempModules.filter((tm) => tm.id !== m.id))}
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Lessons nested */}
                    <div className="mt-3.5 space-y-2.5 pl-3">
                      {m.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex justify-between items-center text-xs text-slate-600">
                          <span className="font-semibold">{lesson.title}</span>
                          <span className="font-mono text-[10px] text-slate-400">({lesson.duration})</span>
                        </div>
                      ))}

                      {/* Mini Lesson Input fields for this specific module */}
                      <div className="mt-4 border-t border-slate-200/50 pt-3.5 space-y-3">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            placeholder="ចំណងជើងមេរៀនរង (e.g., ១.២...)"
                            value={lessonTitle}
                            onChange={(e) => setLessonTitle(e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-400 focus:outline-hidden"
                          />
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="រយៈពេល (e.g., 10:45)"
                              value={lessonDuration}
                              onChange={(e) => setLessonDuration(e.target.value)}
                              className="w-24 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-mono"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddTempLesson(m.id)}
                              className="flex-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 transition select-none"
                            >
                              + បន្ថែមមេរៀន
                            </button>
                          </div>
                        </div>
                        <input
                          type="text"
                          placeholder="ខ្លឹមសារស្រាវជ្រាវ (Lecture notes)..."
                          value={lessonContent}
                          onChange={(e) => setLessonContent(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add module banner */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="បន្ថែមជំពូកធំ (e.g. មេរៀនទី២៖ ...)"
                  value={moduleTitle}
                  onChange={(e) => setModuleTitle(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddTempModule}
                  className="rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  + បង្កើតជំពូកថ្មី
                </button>
              </div>
            </div>

            {/* Submit full form buttons */}
            <div className="border-t border-slate-100 pt-6 flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                បោះបង់
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-black text-white hover:bg-blue-700 transition cursor-pointer"
              >
                សម្រេចការដាក់លក់ (Publish Course)
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Instructor Courses List */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-4">📚 វគ្គសិក្សាកំពុងដំណើរការ ({instructorCourses.length})</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {instructorCourses.map((course) => {
                const totalLess = course.modules.reduce((sm, md) => sm + md.lessons.length, 0);
                return (
                  <div key={course.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-32 w-full rounded-xl object-cover mb-4 animate-fade-in"
                    />
                    <h4 className="line-clamp-1 text-xs font-bold text-slate-900">{course.title}</h4>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{course.shortDescription}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span className="font-mono font-bold text-blue-600">${course.price}</span>
                      <span className="text-slate-400 font-mono">{totalLess} មេរៀន</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sales Transactions Board Table */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-4">📈 របាយការណ៍លក់ និងអតិថិជន (Earnings Log)</h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-150 bg-white shadow-2xs">
              <table className="w-full text-left font-sans text-xs">
                <thead className="bg-slate-50 border-b border-slate-150">
                  <tr>
                    <th className="px-5 py-3.5 font-bold text-slate-500 uppercase">ឈ្មោះសិស្ស (Student)</th>
                    <th className="px-5 py-3.5 font-bold text-slate-500 uppercase">វគ្គសិក្សាដែលទិញ (Course Purchased)</th>
                    <th className="px-5 py-3.5 font-bold text-slate-500 uppercase">កាលបរិច្ឆេទ (Date)</th>
                    <th className="px-5 py-3.5 font-bold text-slate-500 uppercase text-right">ប្រាក់ចំណូល (Earnings)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {instructorSales.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-5 py-10 text-center text-slate-400 italic">
                        មិនទាន់មានសិស្សចុះឈ្មោះទិញរៀននៅឡើយទេ
                      </td>
                    </tr>
                  ) : (
                    instructorSales.map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50/50 transition">
                        <td className="px-5 py-3.5 font-bold text-slate-800">{sale.senderName}</td>
                        <td className="px-5 py-3.5 text-slate-600 max-w-xs truncate">{sale.courseTitle}</td>
                        <td className="px-5 py-3.5 font-mono text-slate-400">
                          {new Date(sale.date).toLocaleDateString('kh-KH', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td className="px-5 py-3.5 font-mono font-bold text-blue-600 text-right">
                          +${sale.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
