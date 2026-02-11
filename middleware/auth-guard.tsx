import React from 'react';

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Route guard stub. Always allows access for now.
 * Ready for Firebase or Auth0 integration.
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({ children, fallback }) => {
  const isAuthenticated = true; // Stubbed logic

  if (!isAuthenticated) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="min-h-[400px] flex items-center justify-center">
        <p className="text-gray-500 font-medium">Please sign in to May's Kitchen to proceed. 🍓</p>
      </div>
    );
  }

  return <>{children}</>;
};
