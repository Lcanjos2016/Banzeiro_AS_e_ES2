import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import Login from "../../components/Login";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }));
jest.mock("../../firebase", () => ({ auth: { name: "auth" }, db: { name: "db" } }));
jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn()
}));
jest.mock("firebase/firestore", () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn()
}));

describe("CT-005 — Bloquear login antes da verificação da conta", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.alert = jest.fn();
    window.console.error = jest.fn();
    window.console.warn = jest.fn();
    signOut.mockResolvedValue(undefined);
  });

  test("encerra a sessão e impede navegação quando a conta não está verificada", async () => {
    signInWithEmailAndPassword.mockResolvedValue({
      user: {
        uid: "user-unverified",
        email: "nao.verificado@banzeiro.com",
        emailVerified: false
      }
    });

    render(<Login />);
    fireEvent.change(screen.getByPlaceholderText("Seu e-mail"), {
      target: { value: "nao.verificado@banzeiro.com" }
    });
    fireEvent.change(screen.getByPlaceholderText("Sua senha"), {
      target: { value: "Senha@123" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() => {
      expect(signOut).toHaveBeenCalledWith({ name: "auth" });
      expect(window.alert).toHaveBeenCalledWith("Verifique sua conta para continuar.");
    });
    expect(getDoc).not.toHaveBeenCalled();
    expect(setDoc).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
