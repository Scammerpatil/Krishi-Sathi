// PrivateRoutes.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

const PrivateRoutes = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/api/auth/verify`,
          {
            withCredentials: true,
          }
        );
        if (response.status === 200 && response.data.user.name === "Admin") {
          setUser(response.data.user);
        }
        if (response.status === 200 && response.data.user) {
          setUser(response.data.user);
        }
      } catch (error) {
        console.error("Private route verification failed", error);
      } finally {
        setLoading(false);
      }
    };

    if (!user) {
      verifyUser();
    } else {
      setLoading(false);
    }
  }, [user, setUser]);

  if (loading) return <Loading />;

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoutes;
