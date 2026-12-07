import {fireEvent,render,screen} from "@testing-library/react";
import Home from "../../components/Home";
const mockNavigate=jest.fn();
jest.mock("react-router-dom",()=>({useNavigate:()=>mockNavigate}));
describe("Regressão — página inicial",()=>{
 beforeEach(()=>mockNavigate.mockClear());
 test("exibe textos e logo",()=>{render(<Home/>);expect(screen.getByText("Seja Bem Vindo ao Banzeiro")).toBeInTheDocument();expect(screen.getByText("O seu site de Monitoramento Climatico")).toBeInTheDocument();expect(screen.getByAltText("Banzeiro Logo")).toBeInTheDocument();});
 test("navega para cadastro e login",()=>{render(<Home/>);fireEvent.click(screen.getByRole("button",{name:"Cadastro"}));expect(mockNavigate).toHaveBeenCalledWith("/register");fireEvent.click(screen.getByRole("button",{name:"Login"}));expect(mockNavigate).toHaveBeenCalledWith("/login");fireEvent.click(screen.getByText("Entrar"));expect(mockNavigate).toHaveBeenCalledWith("/login");});
});