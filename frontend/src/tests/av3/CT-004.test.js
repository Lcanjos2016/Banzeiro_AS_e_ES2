import {fireEvent,render,screen,waitFor} from "@testing-library/react";
import {signInWithEmailAndPassword} from "firebase/auth";
import Login from "../../components/Login";
const mockNavigate=jest.fn();
jest.mock("react-router-dom",()=>({useNavigate:()=>mockNavigate}));
jest.mock("../../firebase",()=>({auth:{name:"auth"},db:{name:"db"}}));
jest.mock("firebase/auth",()=>({signInWithEmailAndPassword:jest.fn(),signOut:jest.fn()}));
jest.mock("firebase/firestore",()=>({doc:jest.fn(),getDoc:jest.fn(),setDoc:jest.fn()}));
describe("CT-004 — senha inválida",()=>{
 beforeEach(()=>{jest.clearAllMocks();window.alert=jest.fn();window.console.error=jest.fn();window.console.warn=jest.fn();});
 test("exibe erro e não navega quando credenciais são rejeitadas",async()=>{
  signInWithEmailAndPassword.mockRejectedValue(new Error("Credenciais invalidas"));
  render(<Login/>);
  fireEvent.change(screen.getByPlaceholderText("Seu e-mail"),{target:{value:"joao.pereira@email.com"}});
  fireEvent.change(screen.getByPlaceholderText("Sua senha"),{target:{value:"SenhaErrada#1"}});
  fireEvent.click(screen.getByRole("button",{name:"Entrar"}));
  await waitFor(()=>expect(window.alert).toHaveBeenCalledWith("Erro ao fazer login: Credenciais invalidas"));
  expect(mockNavigate).not.toHaveBeenCalled();
 });
});