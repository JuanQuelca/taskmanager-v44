import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import TaskInput from "./TaskInput";

describe("TaskInput", () => {
  it("llama a onAdd con el texto escrito por el usuario", async () => {
    // Arrange
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<TaskInput onAdd={onAdd} />);

    const input = screen.getByPlaceholderText("Escribe una tarea...");
    const button = screen.getByRole("button", {
      name: /agregar tarea/i,
    });

    // Act
    await user.type(input, "Comprar pan");
    await user.click(button);

    // Assert
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith("Comprar pan");
  });

  it("no llama a onAdd cuando el campo está vacío", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<TaskInput onAdd={onAdd} />);

    const button = screen.getByRole("button", {
      name: /agregar tarea/i,
    });

    await user.click(button);

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("no llama a onAdd cuando el campo contiene solo espacios", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<TaskInput onAdd={onAdd} />);

    const input = screen.getByPlaceholderText("Escribe una tarea...");
    const button = screen.getByRole("button", {
      name: /agregar tarea/i,
    });

    await user.type(input, "   ");
    await user.click(button);

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("limpia el campo después de agregar una tarea válida", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<TaskInput onAdd={onAdd} />);

    const input = screen.getByPlaceholderText("Escribe una tarea...");
    const button = screen.getByRole("button", {
      name: /agregar tarea/i,
    });

    await user.type(input, "Preparar informe");
    await user.click(button);

    expect(input).toHaveValue("");
  });

  it("actualiza el valor del campo mientras el usuario escribe", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();

    render(<TaskInput onAdd={onAdd} />);

    const input = screen.getByPlaceholderText("Escribe una tarea...");

    await user.type(input, "Nueva actividad");

    expect(input).toHaveValue("Nueva actividad");
  });
});