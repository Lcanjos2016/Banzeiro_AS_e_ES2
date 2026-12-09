import {fireEvent,render,screen,waitFor} from "@testing-library/react";
import {signInWithEmailAndPassword} from "firebase/auth";
import {doc,getDoc,setDoc} from "firebase/firestore";
import Login from "../../components/Login";
const mockNavigate=jest.fn();
jest.mock("react-router-dom",()=>({useNavigate:()=>mockNavigate}));
jest.mock("../../firebase",()=>({auth:{name:"auth"},db:{name:"db"}}));
jest.mock("firebase/auth",()=>({signInWithEmailAndPassword:jest.fn(),signOut:jest.fn()}));
jest.mock("firebase/firestore",()=>({doc:jest.fn(),getDoc:jest.fn(),setDoc:jest.fn()}));
describe("CT-003 — login válido",()=>{
 beforeEach(()=>{jest.clearAllMocks();window.alert=jest.fn();window.console.error=jest.fn();window.console.warn=jest.fn();doc.mockReturnValue({path:"users/user-ct003"});getDoc.mockResolvedValue({exists:()=>false});setDoc.mockResolvedValue();});
 test("autentica usuário verificado e navega ao dashboard",async()=>{
  signInWithEmailAndPassword.mockResolvedValue({user:{uid:"user-ct003",email:"joao.pereira@email.com",emailVerified:true,displayName:"João Pereira",photoURL:""}});
  render(<Login/>);
  fireEvent.change(screen.getByPlaceholderText("Seu e-mail"),{target:{value:"joao.pereira@email.com"}});
  fireEvent.change(screen.getByPlaceholderText("Sua senha"),{target:{value:"Senha@123"}});
  fireEvent.click(screen.getByRole("button",{name:"Entrar"}));
  await waitFor(()=>expect(signInWithEmailAndPassword).toHaveBeenCalledWith({name:"auth"},"joao.pereira@email.com","Senha@123"));
  expect(setDoc).toHaveBeenCalledWith({path:"users/user-ct003"},expect.objectContaining({uid:"user-ct003",email:"joao.pereira@email.com",nome:"João Pereira"}));
  expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
 });
});