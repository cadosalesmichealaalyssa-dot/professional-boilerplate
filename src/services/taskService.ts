import { AppDataSource } from '../config/data-source';
import { Task } from '../entities/task';

export class TaskService {
  private taskRepo = AppDataSource.getRepository(Task);

  async getAll(userId?: number, isAdmin = false) {
    if (isAdmin) {
      return this.taskRepo.find({
        order: { createdAt: 'DESC' },
      });
    }

    if (!userId) return [];

    return this.taskRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async create(data: Partial<Task>, userId?: number) {
    const assigneeId = Number((data as any).assigneeId || userId || 0) || undefined;

    const task = this.taskRepo.create({
      ...data,
      userId: assigneeId,
      dueDate: data.dueDate ? data.dueDate : undefined,
      description: data.description ? data.description : undefined,
    });
    return this.taskRepo.save(task);
  }

  async update(id: number, data: Partial<Task>) {
    const task = await this.taskRepo.findOneBy({ id });
    if (!task) return null;

    if ((data as any).assigneeId) {
      task.userId = Number((data as any).assigneeId);
    }

    Object.assign(task, data);
    return this.taskRepo.save(task);
  }

  async remove(id: number) {
    const task = await this.taskRepo.findOneBy({ id });
    if (!task) return false;
    await this.taskRepo.remove(task);
    return true;
  }
}