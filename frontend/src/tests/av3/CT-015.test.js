import { fireEvent, render, screen } from "@testing-library/react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc } from "firebase/firestore";
import Register from "../../components/Register";

jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("../../firebase", () => ({ auth: { name: "auth" }, db: { name: "db" } }));
jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  sendEmailVerification: jest.fn(),
  updateProfile: jest.fn()
}));
jest.mock("firebase/firestore", () => ({ doc: jest.fn(), setDoc: jest.fn() }));

function submitRegistration() {
  const form = screen.getByRole("button", { name: "Confirmar Conta" }).closest("form");
  fireEvent.submit(form);
}

describe("CT-015 — Impedir cadastro com campos obrigatórios vazios ou inválidos", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.alert = jest.fn();
  });

  test("A — rejeita nome vazio", () => {
    render(<Register />);
    fireEvent.change(screen.getByPlaceholderText("Inserir Email"), {
      target: { value: "joao.silva@email.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Criar Senha"), {
      target: { value: "Banzeiro@123" }
    });
    fireEvent.change(screen.getByPlaceholderText("Confirmar Senha"), {
      target: { value: "Banzeiro@123" }
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Itacoatiara-AM" }
    });

    submitRegistration();

    expect(window.alert).toHaveBeenCalledWith("Informe seu nome completo.");
    expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
    expect(setDoc).not.toHaveBeenCalled();
  });

  test("B — rejeita endereço de e-mail inválido", () => {
    render(<Register />);
    fireEvent.change(screen.getByPlaceholderText("Nome completo"), {
      target: { value: "João Silva" }
    });
    fireEvent.change(screen.getByPlaceholderText("Inserir Email"), {
      target: { value: "joao.email.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Criar Senha"), {
      target: { value: "Banzeiro@123" }
    });
    fireEvent.change(screen.getByPlaceholderText("Confirmar Senha"), {
      target: { value: "Banzeiro@123" }
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Itacoatiara-AM" }
    });

    submitRegistration();

    expect(window.alert).toHaveBeenCalledWith("Informe um endereço de e-mail válido.");
    expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
  });

  test("C — rejeita senha fora da política mínima de seis caracteres", () => {
    render(<Register />);
    fireEvent.change(screen.getByPlaceholderText("Nome completo"), {
      target: { value: "João Silva" }
    });
    fireEvent.change(screen.getByPlaceholderText("Inserir Email"), {
      target: { value: "joao.silva@email.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Criar Senha"), {
      target: { value: "123" }
    });
    fireEvent.change(screen.getByPlaceholderText("Confirmar Senha"), {
      target: { value: "123" }
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Itacoatiara-AM" }
    });

    submitRegistration();

    expect(window.alert).toHaveBeenCalledWith("Senha deve ter no mínimo 6 caracteres.");
    expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
  });

  test("D — rejeita confirmação diferente da senha", () => {
    render(<Register />);
    fireEvent.change(screen.getByPlaceholderText("Nome completo"), {
      target: { value: "João Silva" }
    });
    fireEvent.change(screen.getByPlaceholderText("Inserir Email"), {
      target: { value: "joao.silva@email.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Criar Senha"), {
      target: { value: "Banzeiro@123" }
    });
    fireEvent.change(screen.getByPlaceholderText("Confirmar Senha"), {
      target: { value: "OutraSenha123" }
    });
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Itacoatiara-AM" }
    });

    submitRegistration();

    expect(window.alert).toHaveBeenCalledWith("As senhas não coincidem.");
    expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
  });
});
