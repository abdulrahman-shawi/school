"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  ClipboardList,
  DollarSign,
  Bell,
  Home,
  GraduationCap,
  LogOut,
  Settings,
  FileText,
  Award,
  UserCircle,
  School,
} from "lucide-react";

interface SidebarProps {
  role: string;
}

const menuItems: Record<string, Array<{ label: string; href: string; icon: React.ReactNode }>> = {
  ADMIN: [
    { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={20} /> },
    { label: "Admins", href: "/admin/admins", icon: <Users size={20} /> },
    { label: "Teachers", href: "/admin/teachers", icon: <GraduationCap size={20} /> },
    { label: "Students", href: "/admin/students", icon: <School size={20} /> },
    { label: "Parents", href: "/admin/parents", icon: <UserCircle size={20} /> },
    { label: "Classes", href: "/admin/classes", icon: <BookOpen size={20} /> },
    { label: "Subjects", href: "/admin/subjects", icon: <FileText size={20} /> },
    { label: "Exams", href: "/admin/exams", icon: <Award size={20} /> },
    { label: "Attendance", href: "/admin/attendance", icon: <Calendar size={20} /> },
    { label: "Fees", href: "/admin/fees", icon: <DollarSign size={20} /> },
    { label: "Notices", href: "/admin/notices", icon: <Bell size={20} /> },
    { label: "Homework", href: "/admin/homework", icon: <ClipboardList size={20} /> },
    { label: "Settings", href: "/admin/settings", icon: <Settings size={20} /> },
  ],
  TEACHER: [
    { label: "Dashboard", href: "/teacher", icon: <LayoutDashboard size={20} /> },
    { label: "My Students", href: "/teacher/students", icon: <School size={20} /> },
    { label: "My Classes", href: "/teacher/classes", icon: <BookOpen size={20} /> },
    { label: "Exam Timetable", href: "/teacher/exams", icon: <Award size={20} /> },
    { label: "Marks", href: "/teacher/marks", icon: <FileText size={20} /> },
    { label: "Attendance", href: "/teacher/attendance", icon: <Calendar size={20} /> },
    { label: "Homework", href: "/teacher/homework", icon: <ClipboardList size={20} /> },
    { label: "Notices", href: "/teacher/notices", icon: <Bell size={20} /> },
  ],
  STUDENT: [
    { label: "Dashboard", href: "/student", icon: <LayoutDashboard size={20} /> },
    { label: "My Subjects", href: "/student/subjects", icon: <BookOpen size={20} /> },
    { label: "Timetable", href: "/student/timetable", icon: <Calendar size={20} /> },
    { label: "Exams", href: "/student/exams", icon: <Award size={20} /> },
    { label: "Results", href: "/student/results", icon: <FileText size={20} /> },
    { label: "Attendance", href: "/student/attendance", icon: <Calendar size={20} /> },
    { label: "Fees", href: "/student/fees", icon: <DollarSign size={20} /> },
    { label: "Homework", href: "/student/homework", icon: <ClipboardList size={20} /> },
    { label: "Notices", href: "/student/notices", icon: <Bell size={20} /> },
  ],
  PARENT: [
    { label: "Dashboard", href: "/parent", icon: <LayoutDashboard size={20} /> },
    { label: "My Children", href: "/parent/children", icon: <School size={20} /> },
    { label: "Notices", href: "/parent/notices", icon: <Bell size={20} /> },
  ],
};

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const items = menuItems[role] || [];

  return (
    <aside className="w-64 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <Link href="/" className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              ProSchool
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Management System
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-3 px-4 py-2.5 w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
