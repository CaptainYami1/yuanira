import { useSelector } from "react-redux";
import { Navigate } from "react-router";

export function PublicRoute({ children }: any) {
  const isAuthenticated = useSelector((state: any) => state.auth.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/overview" replace />;
  }

  return children;
}
