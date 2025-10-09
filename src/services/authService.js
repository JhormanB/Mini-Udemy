// Authentication service using Firebase Auth
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

// Sign in with email and password
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Create new user account
export const signUp = async (email, password, displayName, role = 'student') => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update user profile with display name
    await updateProfile(userCredential.user, {
      displayName: displayName
    });

    // Store user role in Firestore
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: displayName,
      role: role,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // Also store in localStorage as backup
    localStorage.setItem('userRole', role);
    
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Sign out user
export const signOutUser = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem('userRole');
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get user role from Firestore
const getUserRole = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      const userData = userDoc.data();
      return userData.role || 'student';
    }
    // Fallback to localStorage if Firestore doesn't have the user
    const localRole = localStorage.getItem('userRole') || 'student';
    return localRole;
  } catch (error) {
    console.error('Error getting user role:', error);
    const localRole = localStorage.getItem('userRole') || 'student';
    return localRole;
  }
};

// Listen to authentication state changes
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      const role = await getUserRole(user.uid);
      callback({ user, role });
    } else {
      callback(null);
    }
  });
};

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Update user role
export const updateUserRole = async (uid, newRole) => {
  try {
    await setDoc(doc(db, 'users', uid), {
      role: newRole,
      updatedAt: new Date()
    }, { merge: true });
    
    // Update localStorage as backup
    localStorage.setItem('userRole', newRole);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
