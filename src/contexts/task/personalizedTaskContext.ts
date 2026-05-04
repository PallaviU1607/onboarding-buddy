
import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { PersonalizedTask, TaskStatus, TaskAssignment } from "@/types/tasks";
import { api } from "@/lib/api";
import { generatePersonalizedTask } from "../../utils/aiUtils";
import { useAIConfig } from "../AIConfigContext";

export const usePersonalizedTaskContext = () => {
  const [personalizedTasks, setPersonalizedTasks] = useState<PersonalizedTask[]>([]);

  // Load from DB on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasks = await api.get<PersonalizedTask[]>('/personalizedTasks');
        // Parse dates
        const parsedTasks = tasks.map((t: any) => ({
          ...t,
          createdAt: new Date(t.createdAt),
          dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
          completedDate: t.completedDate ? new Date(t.completedDate) : undefined,
          startDate: t.startDate ? new Date(t.startDate) : undefined
        }));
        setPersonalizedTasks(parsedTasks);
      } catch (err) {
        console.error('Failed to load personalizedTasks from DB:', err);
      }
    };
    loadTasks();
  }, []);

  // Get a single personalized task by ID
  const getPersonalizedTask = (id: string): PersonalizedTask | undefined => {
    return personalizedTasks.find(task => task.id === id);
  };

  // Personalized Task CRUD operations
  const addPersonalizedTask = async (taskData: Omit<PersonalizedTask, "id" | "createdAt" | "status">, userId: string) => {
    if (!userId) return;
    
    const newTaskPayload = {
      ...taskData,
      id: Math.random().toString(36).substring(2, 9),
      status: "draft",
      createdAt: new Date().toISOString(), // DB uses strings
      attachments: [],
    };
    
    try {
      const newTask = await api.post<PersonalizedTask>('/personalizedTasks', newTaskPayload);
      
      // Convert dates back for state
      const taskWithDates = {
        ...newTask,
        createdAt: new Date(newTask.createdAt),
        dueDate: newTask.dueDate ? new Date(newTask.dueDate) : undefined,
        completedDate: newTask.completedDate ? new Date(newTask.completedDate) : undefined,
        startDate: newTask.startDate ? new Date(newTask.startDate) : undefined
      };
      
      setPersonalizedTasks((prev) => [...prev, taskWithDates]);
      toast.success("Task created successfully");
    } catch (err) {
      console.error('Failed to add personalizedTask:', err);
      toast.error('Failed to save task');
    }
  };

  const updateTaskStatus = async (id: string, status: TaskStatus, completedDate?: Date) => {
    const taskToUpdate = personalizedTasks.find(t => t.id === id);
    if (!taskToUpdate) return;
    
    const updates: any = { status };
    if (status === "completed" && !taskToUpdate.completedDate) {
      updates.completedDate = completedDate || new Date();
      updates.isOnTime = taskToUpdate.dueDate ? updates.completedDate <= taskToUpdate.dueDate : true;
    }
    
    try {
      await api.patch(`/personalizedTasks/${id}`, updates);
      
      setPersonalizedTasks((prev) => 
        prev.map((task) => {
          if (task.id === id) {
            return { ...task, ...updates };
          }
          return task;
        })
      );
      toast.success(`Task marked as ${status}`);
    } catch (err) {
      console.error('Failed to update task status:', err);
      toast.error('Failed to update status');
    }
  };

  const updatePersonalizedTask = async (id: string, data: Partial<PersonalizedTask>) => {
    try {
      await api.patch(`/personalizedTasks/${id}`, data);
      
      setPersonalizedTasks((prevTasks) => {
        const updatedTasks = prevTasks.map((task) => 
          task.id === id ? { ...task, ...data } : task
        );
        return updatedTasks;
      });
      
      if (Object.keys(data).length > 0) {
        console.log('Updated task with data:', { id, data });
        toast.success("Task updated successfully");
      }
    } catch (err) {
      console.error('Failed to update personalizedTask:', err);
      toast.error('Failed to update task');
    }
  };

  const deletePersonalizedTask = async (id: string) => {
    try {
      await api.delete(`/personalizedTasks/${id}`);
      setPersonalizedTasks((prev) => prev.filter((task) => task.id !== id));
      toast.success("Task deleted successfully");
    } catch (err) {
      console.error('Failed to delete personalizedTask:', err);
      toast.error('Failed to delete task');
    }
  };

  // Get unreviewed completed tasks
  const getUnreviewedTasks = (managerId: string, users: any[]): PersonalizedTask[] => {
    // Find users who report to this manager
    const subordinateUserIds = users
      .filter(u => u.managerId === managerId)
      .map(u => u.id);
    
    // Find completed tasks without reviews from subordinates
    return personalizedTasks.filter(task => 
      task.status === "completed" && 
      !task.reviewId && 
      subordinateUserIds.includes(task.assignedTo)
    );
  };

  // Get tasks that a mentor can review
  const getReviewableTasks = (mentorId: string, users: any[], taskReviews: any[] = []): PersonalizedTask[] => {
    // Find the mentor's manager
    const mentor = users.find(u => u.id === mentorId);
    if (!mentor || !mentor.managerId) return [];
    
    const managerId = mentor.managerId;
    
    // Find new hires who report to the same manager
    const newHireIds = users
      .filter(u => u.managerId === managerId && u.role === "new-hire")
      .map(u => u.id);
    
    // Find completed tasks from these new hires that don't have a review assigned yet
    return personalizedTasks.filter(task => {
      // Check if task is completed and assigned to a new hire under the same manager
      if (task.status !== "completed" || !newHireIds.includes(task.assignedTo)) {
        return false;
      }
      
      // Check if task already has a reviewId
      if (task.reviewId) {
        return false;
      }
      
      // Double-check if there's any review in taskReviews for this task
      const hasExistingReview = taskReviews.some(review => review.taskId === task.id);
      if (hasExistingReview) {
        return false;
      }
      
      return true;
    });
  };

  const { aiConfig } = useAIConfig();
  
  const createPersonalizedTask = useCallback(async (template: any, assignment: TaskAssignment, currentUserId: string) => {
    // Calculate dates
    const startDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + template.estimatedEffort);

    // Prepare task
    const taskId = Math.random().toString(36).substring(2, 9);
    
    // Generate personalized task description using LLM
    const expandedDescription = await generatePersonalizedTask(
      {
        name: template.name,
        description: template.description,
        deliverables: template.deliverables
      },
      assignment.difficulty,
      assignment.priority,
      aiConfig,
      template.estimatedEffort
    ).catch((error) => {
      console.error("Error generating personalized task:", error);
      toast.error("Failed to generate personalized task description. Please try again later.");
      throw new Error("Failed to generate personalized task description");
    });
    
    const newTaskPayload = {
      id: taskId,
      templateId: template.id,
      name: template.name,
      description: template.description,
      expandedDescription,
      deliverables: template.deliverables,
      assignedTo: assignment.assignedToId,
      difficulty: assignment.difficulty,
      priority: assignment.priority,
      estimatedEffort: template.estimatedEffort,
      status: "draft" as const,
      dependencies: assignment.dependencies,
      startDate: startDate.toISOString(),
      dueDate: dueDate.toISOString(),
      attachments: [],
      createdBy: currentUserId,
      createdAt: new Date().toISOString(),
    };
    
    try {
      const savedTask = await api.post<PersonalizedTask>('/personalizedTasks', newTaskPayload);
      
      // Convert dates back for state
      const taskWithDates = {
        ...savedTask,
        createdAt: new Date(savedTask.createdAt),
        startDate: savedTask.startDate ? new Date(savedTask.startDate) : undefined,
        dueDate: savedTask.dueDate ? new Date(savedTask.dueDate) : undefined,
        completedDate: savedTask.completedDate ? new Date(savedTask.completedDate) : undefined,
      };
      
      setPersonalizedTasks((prev) => [...prev, taskWithDates]);
      toast.success("Task created and saved successfully");
    } catch (err) {
      console.error('Failed to save generated task:', err);
      toast.error("Task generated but failed to save to database.");
    }
  }, [aiConfig]);

  const generatePersonalizedTasks = useCallback(async (
    assignments: TaskAssignment[], 
    taskTemplates: any[],
    currentUserId: string,
    hasCompletedDependencies: (taskId: string) => boolean
  ): Promise<boolean> => {
    if (!currentUserId) {
      toast.error("User not authenticated");
      return false;
    }
    
    try {
      const newTasks: PersonalizedTask[] = [];
      
      for (const assignment of assignments) {
        const template = taskTemplates.find(t => t.id === assignment.templateId);
        if (!template) {
          console.error(`Template not found for assignment: ${assignment.templateId}`);
          continue;
        }
        
        // Calculate dates
        const startDate = new Date();
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + template.estimatedEffort);

        // Prepare task
        const taskId = Math.random().toString(36).substring(2, 9);
        
        // Generate personalized task description using LLM
        const expandedDescription = await generatePersonalizedTask(
          {
            name: template.name,
            description: template.description,
            deliverables: template.deliverables
          },
          assignment.difficulty,
          assignment.priority,
          aiConfig,
          template.estimatedEffort
        ).catch((error) => {
          console.error(`Error generating personalized task for ${template.name}:`, error);
          throw new Error(`Failed to generate task: ${template.name}. ${error.message || 'Please try again later.'}`);
        });
        
        // Prepared task
        const newTaskPayload = {
          id: taskId,
          templateId: template.id,
          name: template.name,
          description: template.description,
          expandedDescription,
          deliverables: template.deliverables,
          assignedTo: assignment.assignedToId,
          difficulty: assignment.difficulty,
          priority: assignment.priority,
          estimatedEffort: template.estimatedEffort,
          status: "draft" as const,
          dependencies: assignment.dependencies,
          startDate: startDate.toISOString(),
          dueDate: dueDate.toISOString(),
          attachments: [],
          createdBy: currentUserId,
          createdAt: new Date().toISOString(),
        };
        
        try {
          const savedTask = await api.post<PersonalizedTask>('/personalizedTasks', newTaskPayload);
          
          // Convert dates back for state
          const taskWithDates = {
            ...savedTask,
            createdAt: new Date(savedTask.createdAt),
            startDate: savedTask.startDate ? new Date(savedTask.startDate) : undefined,
            dueDate: savedTask.dueDate ? new Date(savedTask.dueDate) : undefined,
            completedDate: savedTask.completedDate ? new Date(savedTask.completedDate) : undefined,
          };
          
          newTasks.push(taskWithDates);
        } catch (err) {
          console.error(`Failed to save task ${taskId}:`, err);
          // Only show error if no tasks at all were saved
        }
      }
      
      if (newTasks.length === 0) {
        throw new Error("No tasks were saved to the database. Please check your connection.");
      }
      
      setPersonalizedTasks((prev) => [...prev, ...newTasks]);
      toast.success(`Successfully generated and saved ${newTasks.length} tasks`);
      return true;
    } catch (error) {
      console.error("Error in generatePersonalizedTasks:", error);
      throw error; // Re-throw to be handled by the caller
    }
  }, [aiConfig]);

  return {
    personalizedTasks,
    setPersonalizedTasks,
    getPersonalizedTask,
    addPersonalizedTask,
    updateTaskStatus,
    updatePersonalizedTask,
    deletePersonalizedTask,
    generatePersonalizedTasks,
    getUnreviewedTasks,
    getReviewableTasks,
    createPersonalizedTask,
  };
};
