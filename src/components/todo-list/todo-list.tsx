import { Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { TodoListAdd } from "../todo-list-add/todo-list-add";
import { TodoListForm } from "../todo-list-form/todo-list-form";
import styles from "../todo-list/todoListStyle.module.css";
import type { Task } from "../types/types";

export function TodoList() {
  const [lastId, setLaskId] = useState(0);
  const [tasks, setTask] = useState<Task[]>([]);

  useEffect(() => {
    console.log(tasks);
  }, [tasks]);

  function handleCreate(taskText: string) {
    const newTaskObject: Task = {
      id: lastId + 1,
      text: taskText,
      done: false,
    };

    setLaskId((id: number) => id + 1);
    setTask((prevTask) => [...prevTask, newTaskObject]);
  }

  function handleRemove(taskId: number) {
    setTask((prev) => prev.filter((item) => item.id !== taskId));
  }

  function handleChange(changedTask: Task) {
    setTask((prev) =>
      prev.map((task) => {
        if (task.id === changedTask.id) {
          return changedTask;
        }
        return task;
      }),
    );
  }

  function renderTodoList() {
    return tasks.map((currentTask) => (
      <TodoListForm
        key={currentTask.id}
        task={currentTask}
        onChange={handleChange}
        onRemove={handleRemove}
      />
    ));
  }

  return (
    <>
      <Container className={styles.todoListContainer}>
        <Typography className={styles.todoListTitle}>Todo List</Typography>
        <Container className={styles.todoListAddContainer}>
          <TodoListAdd onCreate={handleCreate} />
        </Container>
        <Container className={styles.taskListContainer}>
          {renderTodoList()}
        </Container>
      </Container>
    </>
  );
}
