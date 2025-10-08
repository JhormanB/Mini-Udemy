// Firebase Storage service for file uploads
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { storage } from './firebase';

// Upload course thumbnail
export const uploadCourseThumbnail = async (file, courseId) => {
  try {
    const storageRef = ref(storage, `courses/${courseId}/thumbnail`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Upload course video
export const uploadCourseVideo = async (file, courseId, lessonId) => {
  try {
    const storageRef = ref(storage, `courses/${courseId}/lessons/${lessonId}/video`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Upload course material (PDF, images, etc.)
export const uploadCourseMaterial = async (file, courseId, lessonId, fileName) => {
  try {
    const storageRef = ref(storage, `courses/${courseId}/lessons/${lessonId}/materials/${fileName}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete file from storage
export const deleteFile = async (filePath) => {
  try {
    const storageRef = ref(storage, filePath);
    await deleteObject(storageRef);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
