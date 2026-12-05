
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { checkAdmin } from "../Server/Api";

const ProtectedAdmin = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        await checkAdmin();
        setAuthenticated(true);
      } catch (error) {
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, []);

  if (loading) {
    return <div>Checking admin access...</div>;
  }

  return authenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default ProtectedAdmin;
