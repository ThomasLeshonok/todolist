import {
  Button,
  Checkbox,
  Container,
  InputBase,
  Typography,
} from "@mui/material";
import { Fragment, useRef, useState } from "react";
import binIcon from "../../assets/bin.svg";
import editIcon from "../../assets/edit.svg";
import saveIcon from "../../assets/save.svg";
import undoIcon from "../../assets/undo.svg";
import styles from "../todo-list-form/todolistForm.module.css";
import type { Task } from "../types/types";

interface Props {
  onRemove(id: number): void;
  onChange(task: Task): void;
  task: Task;
}

export function TodoListForm({ task, onChange, onRemove }: Props) {
  const [editedTask, setEditedTask] = useState(task.text);
  const [isEditing, setIsEditing] = useState(false);
  const textAreaRef = useRef<HTMLInputElement>(null);

  function toggleDone() {
    onChange({
      ...task,
      done: !task.done,
    });

    setIsEditing(false);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      setIsEditing(false);
      saveText();
    }
  };

  const saveText = () => {
    const trimmedTask = editedTask.trim();
    const isEmpty = trimmedTask === "";
    setIsEditing(false);
    if (isEmpty) {
      handleDeleteBtn();
      setEditedTask(task.text);
      return;
    }

    onChange({
      ...task,
      text: trimmedTask,
    });
  };

  const handleEditBtn = () => {
    setIsEditing(true);
  };

  const handleUndoBtn = () => {
    setEditedTask(task.text);
    setIsEditing(false);
  };

  const handleDeleteBtn = () => {
    if (window.confirm(`Do You really want delete ${task.text} task?`)) {
      onRemove(task.id);
    }
    setIsEditing(false);
  };

  function renderButtonsDefaultState() {
    return (
      <>
        <Button
          onClick={handleEditBtn}
          className={
            !task.done
              ? styles.taskEditBtn
              : `${styles.taskEditBtn} ${styles.hide}`
          }
        >
          <img src={editIcon} alt="Edit" />
        </Button>
        <Button className={styles.taskDeleteBtn} onClick={handleDeleteBtn}>
          <img src={binIcon} alt="Delete" />
        </Button>
      </>
    );
  }

  function renderButtonsEditState() {
    return (
      <>
        <Button onClick={saveText} className={styles.taskEditBtn}>
          <img src={saveIcon} alt="Save Text" />
        </Button>
        <Button className={styles.taskDeleteBtn} onClick={handleUndoBtn}>
          <img src={undoIcon} alt="Discard Text" />
        </Button>
      </>
    );
  }

  return (
    <>
      <Container className={styles.taskContainer}>
        <Checkbox className={styles.taskDoneCheckbox} onChange={toggleDone} />
        <Container className={styles.taskTextInputContainer}>
          {isEditing ? (
            <InputBase
              className={styles.taskInput}
              inputRef={textAreaRef}
              value={editedTask}
              autoFocus
              multiline
              onChange={(e) => {
                setEditedTask(e.target.value);
              }}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <Typography
              className={
                task.done ? `${styles.text} ${styles.disabled}` : styles.text
              }
              onClick={() => setIsEditing(true)}
            >
              <span>
                {task.text.split("\n").map((line, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                  <Fragment key={index}>
                    {line}
                    <br />
                  </Fragment>
                ))}
              </span>
            </Typography>
          )}
        </Container>
        <Container className={styles.taskBtnContainer}>
          {!isEditing ? renderButtonsDefaultState() : renderButtonsEditState()}
        </Container>
      </Container>
    </>
  );
}
