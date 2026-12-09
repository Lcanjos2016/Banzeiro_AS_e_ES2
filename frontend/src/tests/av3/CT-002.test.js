import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc } from "firebase/firestore";
import Register from "../../components/Register";

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }));
jest.mock("../../firebase", () => ({ auth: { name: "auth" }, db: { name: "db" } }));
jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  sendEmailVerification: jest.fn(),
  updateProfile: jest.fn()
}));
jest.mock("firebase/firestore", () => ({ doc: jest.fn(), setDoc: jest.fn() }));

describe("CT-002 — Impedir cadastro com e-mail duplicado", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.alert = jest.fn();
  });

  test("rejeita o e-mail já utilizado, informa o motivo e não cria perfil", async () => {
    const duplicateError = new Error("Firebase duplicate");
    duplicateError.code = "auth/email-already-in-use";
    createUserWithEmailAndPassword.mockRejectedValue(duplicateError);

    render(<Register />);
    fireEvent.change(screen.getByPlaceholderText("Nome completo"), {
      target: { value: "João Pereira" }
    });
    fireEvent.change(screen.getByPlaceholderText("Inserir Email"), {
      target: { value: "joao.pereira@email.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Criar Senha"), {
      target: { value: "Senha@123" }
    });
    fireEvent.change(screen.getByPlaceholderText("Confirmar Senha"), {
      target: { value: "Senha@123" }
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Itacoatiara-AM" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmar Conta" }));

    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith("Este e-mail já está cadastrado.");
    });
    expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(
      { name: "auth" }, "joao.pereira@email.com", "Senha@123"
    );
    expect(setDoc).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
