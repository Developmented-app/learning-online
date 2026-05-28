import React from 'react';
import { BookOpen, Award, MessageSquare, TrendingUp, Wallet, UserCheck, Search, Sparkles } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User;
  activeTab: 'marketplace' | 'my-learning' | 'instructor' | 'chat';
  setActiveTab: (tab: 'marketplace' | 'my-learning' | 'instructor' | 'chat') => void;
  onSwitchRole: (role: 'student' | 'instructor') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
}

export default function Navbar({
  currentUser,
  activeTab,
  setActiveTab,
  onSwitchRole,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white shadow-xs">
      {/* Top Warning/Info bar for switching roles */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs text-white">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
          <span className="font-medium text-slate-300">
            {currentUser.role === 'student'
              ? 'លោកអ្នកកំពុងប្រើប្រាស់ជា៖ សិស្ស (Student)'
              : 'លោកអ្នកកំពុងប្រើប្រាស់ជា៖ គ្រូបង្រៀន (Instructor)'}
          </span>
          <button
            onClick={() => onSwitchRole(currentUser.role === 'student' ? 'instructor' : 'student')}
            className="ml-3 rounded-md bg-amber-500 px-2 py-0.5 font-bold text-slate-950 transition hover:bg-amber-400"
          >
            ប្តូរតួនាទី (Switch Role)
          </button>
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        {/* Logo */}
        <div
          onClick={() => setActiveTab('marketplace')}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 font-display text-xl font-bold text-white shadow-md shadow-blue-100">
            ស
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              SALA <span className="text-blue-600">Academy</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Online Learning Clone
            </span>
          </div>
        </div>

        {/* Search Input (only shown when in Marketplace tab) */}
        {activeTab === 'marketplace' && (
          <div className="relative mx-4 hidden max-w-xs flex-1 sm:block md:max-w-md lg:max-w-lg">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="ស្វែងរកវគ្គសិក្សា... (Search courses)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-800 outline-hidden transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>
        )}

        {/* Navigation Tabs - Role Dependent and Universal */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
              activeTab === 'marketplace'
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden leading-none md:inline">វគ្គសិក្សាទាំងអស់</span>
          </button>

          {currentUser.role === 'student' ? (
            <button
              onClick={() => setActiveTab('my-learning')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                activeTab === 'my-learning'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Award className="h-4 w-4" />
              <span className="leading-none">ថ្នាក់រៀនរបស់ខ្ញុំ</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('instructor')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                activeTab === 'instructor'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <TrendingUp className="h-4 w-4" />
              <span className="leading-none font-semibold">គ្រប់គ្រងវគ្គសិក្សា</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('chat')}
            className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
              activeTab === 'chat'
                ? 'bg-blue-50 text-blue-600'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span className="leading-none">ប្រព័ន្ធជជែក</span>
            <span className="absolute -top-1 -right-1 flex h-2 w-2 rounded-full bg-blue-500"></span>
          </button>
        </nav>

        {/* Right Info: User Wallet Balance, Profile, and Status */}
        <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
          {/* Wallet Balance Info */}
          <div className="hidden flex-col items-end sm:flex text-right">
            <span className="text-[10px] text-slate-400">
              {currentUser.role === 'student' ? 'ទឹកប្រាក់បញ្ចូល' : 'ចំណូលទទួលបាន'}
            </span>
            <div className="flex items-center gap-1 font-mono text-xs font-semibold text-slate-700">
              <Wallet className="h-3.5 w-3.5 text-blue-500" />
              <span>${currentUser.balance.toFixed(2)}</span>
            </div>
          </div>

          {/* User Profile Avatar with indicator */}
          <div className="flex items-center gap-2">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-9 w-9 rounded-full border border-slate-200 object-cover"
            />
            <div className="hidden flex-col md:flex">
              <span className="max-w-[100px] truncate text-xs font-semibold text-slate-800">
                {currentUser.name}
              </span>
              <span className="text-[9px] text-slate-400">
                maisieclarke641@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Selection Filter (only in Marketplace tab) */}
      {activeTab === 'marketplace' && (
        <div className="border-t border-slate-100 bg-slate-50/50">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8 scrollbar-thin">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              ទាំងអស់ (All Categories)
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
