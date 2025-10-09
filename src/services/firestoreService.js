// Firestore service for database operations
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc, 
  doc, 
  query, 
  where, 
  orderBy,
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// Courses collection operations
export const coursesCollection = collection(db, 'courses');
export const enrollmentsCollection = collection(db, 'enrollments');

// Create a new course
export const createCourse = async (courseData) => {
  try {
    const docRef = await addDoc(coursesCollection, {
      ...courseData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update a course
export const updateCourse = async (courseId, courseData) => {
  try {
    const courseRef = doc(db, 'courses', courseId);
    await updateDoc(courseRef, {
      ...courseData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete a course
export const deleteCourse = async (courseId) => {
  try {
    const courseRef = doc(db, 'courses', courseId);
    await deleteDoc(courseRef);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get all courses
export const getAllCourses = async () => {
  try {
    const q = query(coursesCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const courses = [];
    querySnapshot.forEach((doc) => {
      courses.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, courses };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get courses by instructor
export const getCoursesByInstructor = async (instructorId) => {
  try {
    const q = query(
      coursesCollection, 
      where('instructorId', '==', instructorId)
    );
    const querySnapshot = await getDocs(q);
    const courses = [];
    querySnapshot.forEach((doc) => {
      courses.push({ id: doc.id, ...doc.data() });
    });
    // Sort courses by createdAt on the client side
    courses.sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
      return dateB - dateA; // Descending order
    });
    return { success: true, courses };
  } catch (error) {
    console.error('Error getting courses by instructor:', error);
    return { success: false, error: error.message };
  }
};

// Get single course
export const getCourse = async (courseId) => {
  try {
    const courseRef = doc(db, 'courses', courseId);
    const courseSnap = await getDoc(courseRef);
    if (courseSnap.exists()) {
      return { success: true, course: { id: courseSnap.id, ...courseSnap.data() } };
    } else {
      return { success: false, error: 'Course not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Enroll student in course
export const enrollInCourse = async (courseId, studentId) => {
  try {
    const docRef = await addDoc(enrollmentsCollection, {
      courseId,
      studentId,
      enrolledAt: serverTimestamp(),
      progress: 0,
      completedLessons: []
    });
    return { success: true, enrollmentId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get student enrollments
export const getStudentEnrollments = async (studentId) => {
  try {
    const q = query(
      enrollmentsCollection,
      where('studentId', '==', studentId)
    );
    const querySnapshot = await getDocs(q);
    const enrollments = [];
    querySnapshot.forEach((doc) => {
      enrollments.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, enrollments };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update enrollment progress
export const updateEnrollmentProgress = async (enrollmentId, progress, completedLessons) => {
  try {
    const enrollmentRef = doc(db, 'enrollments', enrollmentId);
    await updateDoc(enrollmentRef, {
      progress,
      completedLessons,
      lastAccessed: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
