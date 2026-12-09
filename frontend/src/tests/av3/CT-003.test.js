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
 beforeEach(()=>{jest.clearAllMocks();window.alert=jest.fn();window.console.error=jest.fn();window.console.warn=jest.fn();doc.mockReturnValue({path:"users/user-1"});getDoc.mockResolvedValue({exists:()=>false});setDoc.mockResolvedValue();});
 test("autentica usuário verificado e navega ao dashboard",async()=>{
  signInWithEmailAndPassword.mockResolvedValue({user:{uid:"user-1",email:"usuario@banzeiro.com",emailVerified:true,displayName:"Usuario",photoURL:""}});
  render(<Login/>);
  fireEvent.change(screen.getByPlaceholderText("Seu e-mail"),{target:{value:"usuario@banzeiro.com"}});
  fireEvent.change(screen.getByPlaceholderText("Sua senha"),{target:{value:"123456"}});
  fireEvent.click(screen.getByRole("button",{name:"Entrar"}));
  await waitFor(()=>expect(signInWithEmailAndPassword).toHaveBeenCalledWith({name:"auth"},"usuario@banzeiro.com","123456"));
  expect(setDoc).toHaveBeenCalledWith({path:"users/user-1"},expect.objectContaining({uid:"user-1",email:"usuario@banzeiro.com",nome:"Usuario"}));
  expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
 });
});