import { useState, useEffect } from "react";
import { toast } from "sonner";
import { TaskTemplate } from "@/types/tasks";
import { api } from "@/lib/api";

export const useTaskTemplateContext = () => {
  const [taskTemplates, setTaskTemplates] = useState<TaskTemplate[]>([]);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await api.get<TaskTemplate[]>('/taskTemplates');
        setTaskTemplates(data.map((t: any) => ({ ...t, createdAt: new Date(t.createdAt) })));
      } catch (err) {
        console.error('Failed to load task templates:', err);
      }
    };
    loadData();
  }, []);

  // Task Template CRUD operations
  // Task Template CRUD operations
  const addTaskTemplate = async (templateData: Omit<TaskTemplate, "id" | "createdAt" | "createdByRole">, userId: string, userRole?: 'admin' | 'manager' | 'mentor' | 'new-hire') => {
    if (!userId) return;
    
    const newTemplatePayload = {
      ...templateData,
      id: Math.random().toString(36).substring(2, 9),
      createdByRole: userRole || 'manager', // Default to 'manager' if role not provided
      createdAt: new Date().toISOString(),
    };
    
    try {
      const newTemplate = await api.post<TaskTemplate>('/taskTemplates', newTemplatePayload);
      setTaskTemplates((prev) => [...prev, { ...newTemplate, createdAt: new Date(newTemplate.createdAt) }]);
      toast.success("Task template created successfully");
    } catch (e) {
      toast.error('Failed to create template');
    }
  };

  const updateTaskTemplate = async (id: string, data: Partial<TaskTemplate>) => {
    try {
      await api.patch(`/taskTemplates/${id}`, data);
      setTaskTemplates((prev) => 
        prev.map((template) => 
          template.id === id ? { ...template, ...data } : template
        )
      );
      toast.success("Task template updated successfully");
    } catch (e) {
      toast.error('Failed to update template');
    }
  };

  const deleteTaskTemplate = async (id: string, taskDependents: string[]) => {
    if (taskDependents.length > 0) {
      return false; // Cannot delete template with dependents
    }
    
    try {
      await api.delete(`/taskTemplates/${id}`);
      setTaskTemplates((prev) => prev.filter((template) => template.id !== id));
      toast.success("Task template deleted successfully");
      return true;
    } catch (e) {
      toast.error('Failed to delete template');
      return false;
    }
  };

  // Get templates accessible to a specific user
  const getUserAccessibleTemplates = (userId: string, users: any[]): TaskTemplate[] => {
    const user = users.find(u => u.id === userId);
    
    if (!user) return [];
    
    // Admin can access all templates
    if (user.role === "admin") {
      return taskTemplates;
    }
    
    // Managers can access their own templates and templates created by admins
    if (user.role === "manager") {
      return taskTemplates.filter(t => 
        t.createdBy === userId || // Their own templates
        t.createdByRole === 'admin' // Templates created by admins
      );
    }
    
    // Other roles have no access to templates directly
    return [];
  };

  return {
    taskTemplates,
    addTaskTemplate,
    updateTaskTemplate,
    deleteTaskTemplate,
    getUserAccessibleTemplates,
  };
};
