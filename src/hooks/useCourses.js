// Custom hook for courses management
import { useState, useEffect } from 'react';
import { getAllCourses, getCoursesByInstructor } from '../services/firestoreService';

export const useCourses = (instructorId = null) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCourses();
  }, [instructorId]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = instructorId 
        ? await getCoursesByInstructor(instructorId)
        : await getAllCourses();
      
      if (result.success) {
        setCourses(result.courses);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const refreshCourses = () => {
    loadCourses();
  };

  return {
    courses,
    loading,
    error,
    refreshCourses
  };
};
