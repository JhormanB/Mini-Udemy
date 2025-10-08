// Debug component to show role information (only for development)
import { useAuth } from '../context/AuthContext';

const RoleDebug = () => {
  const { user, role, isAuthenticated, isInstructor, isStudent, loading } = useAuth();

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-lg text-xs font-mono z-50 max-w-xs">
      <div className="font-bold mb-2">🔧 Debug Info</div>
      <div>Auth: {isAuthenticated ? '✅' : '❌'}</div>
      <div>Loading: {loading ? '⏳' : '✅'}</div>
      <div>Role: {role || 'null'}</div>
      <div>Is Instructor: {isInstructor ? '✅' : '❌'}</div>
      <div>Is Student: {isStudent ? '✅' : '❌'}</div>
      <div>User ID: {user?.uid?.substring(0, 8)}...</div>
      <div>Email: {user?.email || 'null'}</div>
      <div>Display Name: {user?.displayName || 'null'}</div>
    </div>
  );
};

export default RoleDebug;
