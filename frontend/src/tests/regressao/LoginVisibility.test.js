import {fireEvent,render,screen} from "@testing-library/react";
import Login from "../../components/Login";
const mockNavigate=jest.fn();
jest.mock("react-router-dom",()=>({useNavigate:()=>mockNavigate}));
jest.mock("../../firebase",()=>({auth:{name:"auth"},db:{name:"db"}}));
jest.mock("firebase/auth",()=>({signInWithEmailAndPassword:jest.fn()}));
jest.mock("firebase/firestore",()=>({doc:jest.fn(),getDoc:jest.fn(),setDoc:jest.fn()}));
describe("Regressão — visibilidade da senha",()=>{
 test("alterna entre senha oculta e visível",()=>{render(<Login/>);const field=screen.getByPlaceholderText("Sua senha");expect(field).toHaveAttribute("type","password");fireEvent.click(screen.getByLabelText("Mostrar senha"));expect(field).toHaveAttribute("type","text");fireEvent.click(screen.getByLabelText("Ocultar senha"));expect(field).toHaveAttribute("type","password");});
});