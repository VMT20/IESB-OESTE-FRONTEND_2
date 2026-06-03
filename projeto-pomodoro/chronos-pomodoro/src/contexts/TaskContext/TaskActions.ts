import type { TaskModel } from '../../models/TaskModel';

export const TaskActionTypes = {
  START_TASK: 'START_TASK',
  INTERRUPT_TASK: 'INTERRUPT_TASK',
  RESET_STATE: 'RESET_STATE',
} as const;

// Apenas a criação de tarefa precisa carregar dados (payload)
export type TaskActionsWithPayload = {
  type: typeof TaskActionTypes.START_TASK;
  payload: TaskModel;
};

// 🎯 CORREÇÃO: Movemos o INTERRUPT_TASK para cá, já que interromper NÃO precisa de payload!
export type TaskActionsWithoutPayload =
  | {
      type: typeof TaskActionTypes.INTERRUPT_TASK;
    }
  | {
      type: typeof TaskActionTypes.RESET_STATE;
    };

export type TaskActionModel = TaskActionsWithPayload | TaskActionsWithoutPayload;