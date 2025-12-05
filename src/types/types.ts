// User and Authentication Types
export interface User {
    id: string;
    username: string;
    email: string;
    fullName: string;
    role: 'admin' | 'instructor' | 'student';
    avatar?: string;
}

// Master Data Types
export interface TrainingConfiguration {
    id: string;
    code: string;
    name: string;
    description: string;
    credits: number;
    departmentId: string;
    instructorId: string;
    status: 'active' | 'inactive';
    createdAt: string;
}

export interface Student {
    id: string;
    studentId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    departmentId: string;
    enrollmentDate: string;
    status: 'active' | 'inactive' | 'graduated';
    avatar?: string;
}

export interface Instructor {
    id: string;
    employeeId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    departmentId: string;
    specialization: string;
    joinDate: string;
    status: 'active' | 'inactive';
    avatar?: string;
}

export interface Department {
    id: string;
    code: string;
    name: string;
    description: string;
    headId?: string;
    status: 'active' | 'inactive';
    createdAt: string;
}

// Operations Types
export interface Enrollment {
    id: string;
    studentId: string;
    courseId: string;
    enrollmentDate: string;
    status: 'enrolled' | 'completed' | 'dropped' | 'failed';
    grade?: string;
}

export interface Attendance {
    id: string;
    studentId: string;
    courseId: string;
    date: string;
    status: 'present' | 'absent' | 'late' | 'excused';
    remarks?: string;
}

export interface Assignment {
    id: string;
    courseId: string;
    title: string;
    description: string;
    dueDate: string;
    maxScore: number;
    status: 'active' | 'closed';
}

export interface AssignmentSubmission {
    id: string;
    assignmentId: string;
    studentId: string;
    submittedDate: string;
    score?: number;
    feedback?: string;
    status: 'submitted' | 'graded' | 'late' | 'missing';
}

export interface Grade {
    id: string;
    studentId: string;
    courseId: string;
    assignmentId?: string;
    score: number;
    maxScore: number;
    percentage: number;
    letterGrade: string;
    remarks?: string;
    gradedDate: string;
}

// Report Types
export interface StudentPerformance {
    studentId: string;
    studentName: string;
    courseId: string;
    courseName: string;
    averageScore: number;
    attendanceRate: number;
    assignmentsCompleted: number;
    totalAssignments: number;
    currentGrade: string;
}

export interface AttendanceReport {
    courseId: string;
    courseName: string;
    totalClasses: number;
    presentCount: number;
    absentCount: number;
    lateCount: number;
    attendanceRate: number;
}

export interface CourseCompletion {
    courseId: string;
    courseName: string;
    totalEnrolled: number;
    completed: number;
    inProgress: number;
    dropped: number;
    failed: number;
    completionRate: number;
}

export interface DepartmentStatistics {
    departmentId: string;
    departmentName: string;
    totalStudents: number;
    totalInstructors: number;
    totalCourses: number;
    averageGrade: number;
    averageAttendance: number;
}

// Utility Types
export interface PaginationParams {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
}

export interface TableColumn {
    key: string;
    label: string;
    sortable?: boolean;
    render?: (value: any, row: any) => React.ReactNode;
}

export interface FormField {
    name: string;
    label: string;
    type: 'text' | 'email' | 'number' | 'select' | 'textarea' | 'date';
    required?: boolean;
    options?: { value: string; label: string }[];
    placeholder?: string;
    validation?: (value: any) => string | undefined;
}
