export const dynamic = "force-dynamic";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { School, BookOpen, Calendar, DollarSign } from "lucide-react";

async function getParentStats(userId: string) {
  const parent = await prisma.parent.findUnique({
    where: { userId },
    include: {
      students: {
        include: {
          class: true,
          _count: {
            select: {
              attendances: true,
              marks: true,
            },
          },
        },
      },
    },
  });

  if (!parent) return null;

  return {
    parent,
    children: parent.students.length,
  };
}

export default async function ParentDashboard() {
  const session = await auth();
  const stats = session?.user?.id
    ? await getParentStats(session.user.id)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Parent Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Welcome back, {session?.user?.name}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          My Children
        </h3>
        {stats?.parent.students && stats.parent.students.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.parent.students.map((student) => (
              <div
                key={student.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <School className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {student.userId}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Admission: {student.admissionNo}
                    </p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <BookOpen className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Class
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {student.class?.name || "N/A"}
                    </p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <Calendar className="w-4 h-4 mx-auto text-green-600 mb-1" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Attendance
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {student._count.attendances}
                    </p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <DollarSign className="w-4 h-4 mx-auto text-orange-600 mb-1" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Exams
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {student._count.marks}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No children registered
          </p>
        )}
      </div>
    </div>
  );
}
