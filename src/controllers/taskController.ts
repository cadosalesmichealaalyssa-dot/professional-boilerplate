import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';

const taskService = new TaskService();

export class TaskController {
  static async getTasks(req: Request, res: Response, next: NextFunction) {
    try {
      const authUser = (req as any).user;
      const userId = Number(authUser?.id || authUser?.userId || 0) || undefined;
      const isAdmin = String(authUser?.role ?? '').trim().toUpperCase() === 'ADMIN';

      const tasks = await taskService.getAll(userId, isAdmin);
      res.status(200).json({ success: true, data: tasks });
    } catch (err) {
      next(err);
    }
  }

  static async createTask(req: Request, res: Response, next: NextFunction) {
    try {
      const authUser = (req as any).user;
      const userId = Number(authUser?.id || authUser?.userId || 0) || undefined;

      const created = await taskService.create(req.body, userId);
      res.status(201).json({ success: true, data: created });
    } catch (err) {
      next(err);
    }
  }

  static async updateTask(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const updated = await taskService.update(id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      return res.status(200).json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }

  static async deleteTask(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const deleted = await taskService.remove(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      return res.status(200).json({ success: true, message: 'Task deleted' });
    } catch (err) {
      next(err);
    }
  }
}