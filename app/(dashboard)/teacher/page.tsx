export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  Users,
  BookOpen,
  Calendar,
  ClipboardList,
  Award,
} from "lucide-react";

async function getTeacherStats(userId: string) {
  const teacher = await prisma.teacher.findUnique({
    where: { userId },
    include: {
      classTeacherAssignments: true,
      timetableEntries: { include: { subject: true, class: true } },
      _count: {
        select: {
          timetableEntries: true,
        },
      },
    },
  });

  if (!teacher) return null;

  const studentCount = await prisma.student.count({
    where: {
      classId: { in: teacher.classTeacherAssignments.map((c) => c.id) },
    },
  });

  return {
    teacher,
    assignedClasses: teacher.classTeacherAssignments.length,
    totalSubjects: teacher.timetableEntries.length,
    totalStudents: studentCount,
  };
}

export default async function TeacherDashboard() {
  const session = await auth();
  const stats = session?.user?.id
    ? await getTeacherStats(session.user.id)
    : null;

  const cards = [
    {
      label: "My Classes",
      value: stats?.assignedClasses || 0,
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "My Subjects",
      value: stats?.totalSubjects || 0,
      icon: <Award className="w-6 h-6 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      label: "My Students",
      value: stats?.totalStudents || 0,
      icon: <Users className="w-6 h-6 text-purple-600" />,
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Teacher Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Welcome back, {session?.user?.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Today's Schedule
        </h3>
        {stats?.teacher.timetableEntries && stats.teacher.timetableEntries.length > 0 ? (
          <div className="space-y-3">
            {stats.teacher.timetableEntries.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {entry.subject.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {entry.class.name} {entry.class.section}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {entry.startTime} - {entry.endTime}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No classes scheduled for today
          </p>
        )}
      </div>
    </div>
  );
}
