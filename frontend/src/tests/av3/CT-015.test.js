import {fireEvent,render,screen} from "@testing-library/react";
import {createUserWithEmailAndPassword} from "firebase/auth";
import {setDoc} from "firebase/firestore";
import Register from "../../components/Register";
jest.mock("react-router-dom",()=>({useNavigate:()=>jest.fn()}));
jest.mock("../../firebase",()=>({auth:{name:"auth"},db:{name:"db"}}));
jest.mock("firebase/auth",()=>({createUserWithEmailAndPassword:jest.fn(),sendEmailVerification:jest.fn(),updateProfile:jest.fn()}));
jest.mock("firebase/firestore",()=>({doc:jest.fn(),setDoc:jest.fn()}));
describe("CT-015 — campos obrigatórios e dados inválidos",()=>{
 beforeEach(()=>{jest.clearAllMocks();window.alert=jest.fn();});
 test("impede cadastro quando a cidade não foi selecionada",()=>{
  render(<Register/>);
  fireEvent.change(screen.getByPlaceholderText("Inserir Email"),{target:{value:"novo@banzeiro.com"}});
  fireEvent.change(screen.getByPlaceholderText("Criar Senha"),{target:{value:"123456"}});
  fireEvent.click(screen.getByRole("button",{name:"Confirmar Conta"}));
  expect(window.alert).toHaveBeenCalledWith("Escolha sua cidade.");
  expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
 });
 test("impede senha inferior a seis caracteres",()=>{
  render(<Register/>);
  fireEvent.change(screen.getByPlaceholderText("Inserir Email"),{target:{value:"novo@banzeiro.com"}});
  fireEvent.change(screen.getByPlaceholderText("Criar Senha"),{target:{value:"123"}});
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"Itacoatiara-AM"}});
  fireEvent.click(screen.getByRole("button",{name:"Confirmar Conta"}));
  expect(window.alert).toHaveBeenCalledWith("Senha deve ter no mínimo 6 caracteres.");
  expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();expect(setDoc).not.toHaveBeenCalled();
 });
});