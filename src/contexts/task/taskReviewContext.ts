
import { useState, useCallback, useRef, useEffect } from "react";
import { toast } from "sonner";
import { TaskReview, ReviewStatus } from "@/types/tasks";
import { api } from "@/lib/api";

type UpdateTaskReviewIdFn = (taskId: string, reviewId: string) => void;

export const useTaskReviewContext = () => {
  const [taskReviews, setTaskReviews] = useState<TaskReview[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await api.get<TaskReview[]>('/taskReviews');
        setTaskReviews(data.map((r: any) => ({
          ...r,
          createdAt: new Date(r.createdAt),
          completedDate: r.completedDate ? new Date(r.completedDate) : undefined
        })));
      } catch (err) {
        console.error('Failed to load task reviews:', err);
      }
    };
    loadData();
  }, []);
  const updateTaskReviewIdRef = useRef<UpdateTaskReviewIdFn>((taskId: string, reviewId: string) => {
    console.warn('No task review update handler registered for task:', taskId, 'review:', reviewId);
  });

  // Allow other contexts to register their update handler
  const registerUpdateHandler = useCallback((handler: UpdateTaskReviewIdFn) => {
    updateTaskReviewIdRef.current = handler;
    return () => {
      updateTaskReviewIdRef.current = () => {
        console.warn('Task review update handler has been unregistered');
      };
    };
  }, []);
  
  // Create a stable reference to the update function
  const updateTaskReviewId = useCallback((taskId: string, reviewId: string) => {
    updateTaskReviewIdRef.current(taskId, reviewId);
  }, []);

  // Task Review CRUD operations
  const addTaskReview = async (
    reviewData: Omit<TaskReview, "id" | "createdAt" | "status">, 
    userId: string,
    updateTaskCallback?: (taskId: string, reviewId: string) => Promise<void> | void
  ) => {
    if (!userId) return null;
    
    const newReviewPayload = {
      ...reviewData,
      id: Math.random().toString(36).substring(2, 9),
      status: "assigned",
      createdAt: new Date().toISOString(),
    };
    
    try {
      const savedReview = await api.post<TaskReview>('/taskReviews', newReviewPayload);
      const newReview = {
        ...savedReview,
        createdAt: new Date(savedReview.createdAt)
      };
      // First update the task with the new review ID
      if (updateTaskCallback) {
        console.log('Using callback to update task with review ID:', newReview.id);
        await updateTaskCallback(reviewData.taskId, newReview.id);
      } else {
        console.log('Updating task with review ID:', {
          taskId: reviewData.taskId,
          reviewId: newReview.id
        });
        await updateTaskReviewId(reviewData.taskId, newReview.id);
      }
      
      // Then update the reviews state
      setTaskReviews(prev => [...prev, newReview]);
      
      toast.success("Task review assigned successfully");
      return newReview;
    } catch (error) {
      console.error('Error adding task review:', error);
      toast.error("Failed to add task review");
      return null;
    }
  };

  const updateReviewStatus = async (id: string, status: ReviewStatus, notes?: string, score?: number) => {
    const updates: any = { status };
    if (notes !== undefined) updates.notes = notes;
    if (score !== undefined) updates.score = score;
    if (status === "completed") {
      const reviewToUpdate = taskReviews.find(r => r.id === id);
      if (reviewToUpdate && !reviewToUpdate.completedDate) {
        updates.completedDate = new Date().toISOString();
      }
    }

    try {
      await api.patch(`/taskReviews/${id}`, updates);
      setTaskReviews((prev) => 
        prev.map((review) => {
          if (review.id === id) {
            const updatedReview = { ...review, ...updates };
            if (updates.completedDate) {
              updatedReview.completedDate = new Date(updates.completedDate);
            }
            return updatedReview;
          }
          return review;
        })
      );
      toast.success(`Review marked as ${status}`);
    } catch (e) {
      toast.error('Failed to update review status');
    }
  };

  const updateTaskReview = async (id: string, data: Partial<TaskReview>) => {
    try {
      console.log(`[ReviewContext] Updating review ${id} with:`, data);
      const updatedReview = await api.patch<TaskReview>(`/taskReviews/${id}`, data);
      
      setTaskReviews((prev) => 
        prev.map((review) => 
          String(review.id) === String(id) 
            ? { ...review, ...data } 
            : review
        )
      );
      return updatedReview;
    } catch (e) {
      console.error(`[ReviewContext] Failed to update review ${id}:`, e);
      // Let the caller handle the toast
      throw e;
    }
  };

  const deleteTaskReview = async (id: string, clearReviewIdCallback: (reviewId: string) => void) => {
    try {
      // First call the callback to remove the link from tasks
      clearReviewIdCallback(id);
      
      // Delete from DB
      await api.delete(`/taskReviews/${id}`);
      
      // Then delete the review
      setTaskReviews((prev) => prev.filter((review) => review.id !== id));
      toast.success("Review deleted successfully");
    } catch (e) {
      toast.error('Failed to delete review');
    }
  };

  return {
    taskReviews,
    addTaskReview,
    updateReviewStatus,
    updateTaskReview,
    deleteTaskReview,
    // Expose the register function so TaskProvider can register its handler
    registerUpdateHandler
  };
};
