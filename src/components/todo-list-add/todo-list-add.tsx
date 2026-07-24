import { Button, Container, FormLabel, InputBase } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import styles from "../todo-list-add/todolistAdd.module.css";

interface Props {
  onCreate(taskText: string): void;
}

export function TodoListAdd({ onCreate }: Props) {
  const [newText, setNewText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const isEmpty = newText === "";
    const inputElement = inputRef.current;
    if (!isEmpty) return;

    inputElement?.focus();
  }, [newText]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    handleCreate();
  };

  const handleCreate = () => {
    const trimmedTask = newText.trim();
    const isEmpty = trimmedTask === "";
    if (isEmpty) return;

    onCreate(trimmedTask);
    setNewText("");
  };

  return (
    <>
      <FormLabel className={styles.todoListAdd}>
        <Container className={styles.todoListAddInputContainer}>
          <InputBase
            className={styles.todoListAddInput}
            type="text"
            ref={inputRef}
            maxRows={2}
            multiline
            placeholder="Add a new task"
            value={newText}
            inputProps={{ maxLength: 20 }}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </Container>
      </FormLabel>
      <Button
        type="button"
        className={styles.addTaskBtn}
        onClick={handleCreate}
      >
        Add
      </Button>
    </>
  );
}
