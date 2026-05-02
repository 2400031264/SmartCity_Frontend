import React, { createContext, useContext, useState, useEffect } from "react";
import {
  authAPI, servicesAPI, infrastructureAPI,
  amenitiesAPI, issuesAPI, feedbackAPI, adminUsersAPI,
} from "../services/api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try { const s = localStorage.getItem("user"); return s ? JSON.parse(s) : null; }
    catch { return null; }
  });
  const [publicServices, setPublicServices] = useState([]);
  const [infrastructure, setInfrastructure] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [issues, setIssues] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [adminUsers, setAdminUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => { if (currentUser) loadAllData(); }, [currentUser?.email]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [s, i, a, iss, fb] = await Promise.all([
        servicesAPI.getAll(), infrastructureAPI.getAll(),
        amenitiesAPI.getAll(), issuesAPI.getAll(), feedbackAPI.getAll(),
      ]);
      setPublicServices(s.data || []);
      setInfrastructure(i.data || []);
      setAmenities(a.data || []);
      setIssues(iss.data || []);
      setFeedback(fb.data || []);
    } catch (err) {
      console.error("Load data failed:", err.message);
    } finally { setLoading(false); }
  };

  const loadAdminUsers = async () => {
    try {
      const res = await adminUsersAPI.getAllUsers();
      setAdminUsers(res.data || []);
    } catch (err) {
      console.error("Failed to load users:", err.message);
    }
  };

  const login = async (email, password, role) => {
    try {
      const res = await authAPI.login(email, password, role);
      const user = res.data;
      localStorage.setItem("token", user.token);
      localStorage.setItem("user", JSON.stringify(user));
      setCurrentUser(user);
      addNotification("success", "Login Successful", "Welcome back! A confirmation email has been sent to your inbox.");
      return { success: true };
    } catch (err) { return { success: false, message: err.message }; }
  };

  const register = async (name, email, password) => {
    try {
      const res = await authAPI.register(name, email, password);
      const user = res.data;
      localStorage.setItem("token", user.token);
      localStorage.setItem("user", JSON.stringify(user));
      setCurrentUser(user);
      addNotification("success", "Registration Successful", "Your account has been created!");
      return { success: true };
    } catch (err) { return { success: false, message: err.message }; }
  };

  const logout = async () => {
    try {
      const email = currentUser?.email;
      if (email) {
        await authAPI.logout(email).catch(() => {});
      }
    } catch (_) {}
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setCurrentUser(null);
    setPublicServices([]); setInfrastructure([]);
    setAmenities([]); setIssues([]); setFeedback([]);
    setAdminUsers([]); setNotifications([]);
  };

  const addNotification = (type, title, message) => {
    const id = Date.now();
    setNotifications(prev => [{ id, type, title, message, time: new Date(), read: false }, ...prev].slice(0, 20));
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const sendEmailToUser = async (userId, subject, message) => {
    try {
      await adminUsersAPI.sendEmailToUser(userId, subject, message);
      addNotification("success", "Email Sent", `Your message has been delivered successfully.`);
      return { success: true };
    } catch (err) { return { success: false, message: err.message }; }
  };

  const addService = async (data) => {
    try { const res = await servicesAPI.create(data); setPublicServices(p => [...p, res.data]); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };
  const updateService = async (id, data) => {
    try { const res = await servicesAPI.update(id, data); setPublicServices(p => p.map(s => s.id === id ? res.data : s)); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };
  const deleteService = async (id) => {
    try { await servicesAPI.delete(id); setPublicServices(p => p.filter(s => s.id !== id)); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };

  const addInfrastructure = async (data) => {
    try { const res = await infrastructureAPI.create(data); setInfrastructure(p => [...p, res.data]); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };
  const updateInfrastructure = async (id, data) => {
    try { const res = await infrastructureAPI.update(id, data); setInfrastructure(p => p.map(i => i.id === id ? res.data : i)); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };
  const deleteInfrastructure = async (id) => {
    try { await infrastructureAPI.delete(id); setInfrastructure(p => p.filter(i => i.id !== id)); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };

  const addIssue = async (data) => {
    try { const res = await issuesAPI.create(data); setIssues(p => [res.data, ...p]); addNotification("info", "Issue Reported", "Your issue has been submitted successfully."); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };
  const updateIssueStatus = async (id, status) => {
    try { const res = await issuesAPI.updateStatus(id, status); setIssues(p => p.map(i => i.id === id ? res.data : i)); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };

  const addFeedback = async (data) => {
    try { const res = await feedbackAPI.create(data); setFeedback(p => [res.data, ...p]); addNotification("success", "Feedback Submitted", "Thank you for your feedback!"); return { success: true }; }
    catch (err) { return { success: false, message: err.message }; }
  };

  return (
    <AppContext.Provider value={{
      currentUser, login, register, logout,
      publicServices, addService, updateService, deleteService,
      infrastructure, addInfrastructure, updateInfrastructure, deleteInfrastructure,
      amenities, issues, addIssue, updateIssueStatus,
      feedback, addFeedback, loading, loadAllData,
      adminUsers, loadAdminUsers, sendEmailToUser,
      notifications, addNotification, markNotificationRead, markAllNotificationsRead,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
