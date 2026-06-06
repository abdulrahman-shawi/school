export const dynamic = "force-dynamic";
import { prisma } from "@/lib/db";
import {
  Users,
  GraduationCap,
  School,
  UserCircle,
  BookOpen,
  DollarSign,
  Calendar,
  Award,
} from "lucide-react";

async function getStats() {
  const [admins, teachers, students, parents, classes, subjects] =
    await Promise.all([
      prisma.admin.count(),
      prisma.teacher.count(),
      prisma.student.count(),
      prisma.parent.count(),
      prisma.class.count(),
      prisma.subject.count(),
    ]);

  return { admins, teachers, students, parents, classes, subjects };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      label: "Total Admins",
      value: stats.admins,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "Total Teachers",
      value: stats.teachers,
      icon: <GraduationCap className="w-6 h-6 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      label: "Total Students",
      value: stats.students,
      icon: <School className="w-6 h-6 text-purple-600" />,
      bg: "bg-purple-50",
    },
    {
      label: "Total Parents",
      value: stats.parents,
      icon: <UserCircle className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50",
    },
    {
      label: "Total Classes",
      value: stats.classes,
      icon: <BookOpen className="w-6 h-6 text-pink-600" />,
      bg: "bg-pink-50",
    },
    {
      label: "Total Subjects",
      value: stats.subjects,
      icon: <Award className="w-6 h-6 text-indigo-600" />,
      bg: "bg-indigo-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Welcome to the admin dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.bg}`}>{card.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Add Student", icon: <School size={16} /> },
              { label: "Add Teacher", icon: <GraduationCap size={16} /> },
              { label: "Create Notice", icon: <Calendar size={16} /> },
              { label: "Collect Fees", icon: <DollarSign size={16} /> },
            ].map((action) => (
              <button
                key={action.label}
                className="flex items-center gap-2 p-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            System Status
          </h3>
          <div className="space-y-3">
            {[
              { label: "Database", status: "Connected", color: "text-green-600" },
              { label: "Authentication", status: "Active", color: "text-green-600" },
              { label: "Email Service", status: "Not Configured", color: "text-yellow-600" },
              { label: "Payment Gateway", status: "Not Configured", color: "text-gray-500" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2"
              >
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {item.label}
                </span>
                <span className={`text-sm font-medium ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
