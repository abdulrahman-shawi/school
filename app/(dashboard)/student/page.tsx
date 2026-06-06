export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  BookOpen,
  Calendar,
  Award,
  DollarSign,
  ClipboardList,
  Bell,
} from "lucide-react";

async function getStudentStats(userId: string) {
  const student = await prisma.student.findUnique({
    where: { userId },
    include: {
      class: { include: { classSubjects: { include: { subject: true } } } },
      _count: {
        select: {
          attendances: true,
          marks: true,
          homeworkSubmissions: true,
        },
      },
    },
  });

  if (!student) return null;

  const attendanceRate = await prisma.attendance.count({
    where: {
      studentId: student.id,
      status: "PRESENT",
    },
  });

  const totalFees = await prisma.feeCollection.count({
    where: { studentId: student.id },
  });

  return {
    student,
    subjects: student.class?.classSubjects.length || 0,
    attendance: attendanceRate,
    marks: student._count.marks,
    fees: totalFees,
  };
}

export default async function StudentDashboard() {
  const session = await auth();
  const stats = session?.user?.id
    ? await getStudentStats(session.user.id)
    : null;

  const cards = [
    {
      label: "My Subjects",
      value: stats?.subjects || 0,
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "Attendance Days",
      value: stats?.attendance || 0,
      icon: <Calendar className="w-6 h-6 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      label: "Exams Taken",
      value: stats?.marks || 0,
      icon: <Award className="w-6 h-6 text-purple-600" />,
      bg: "bg-purple-50",
    },
    {
      label: "Fee Records",
      value: stats?.fees || 0,
      icon: <DollarSign className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Student Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Welcome back, {session?.user?.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
            My Subjects
          </h3>
          {stats?.student.class?.classSubjects &&
          stats.student.class.classSubjects.length > 0 ? (
            <div className="space-y-2">
              {stats.student.class.classSubjects.map((cs) => (
                <div
                  key={cs.id}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      {cs.subject.name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {cs.subject.code}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No subjects assigned
            </p>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Tasks
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <ClipboardList className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Mathematics Homework
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Due tomorrow
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <Bell className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Midterm Exam
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Next week
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
