import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../services/authStorage";

type Props = {
  children: ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  if (!isLoggedIn()) return <Navigate to="/login" replace />;
  return <>{children}</>;
}