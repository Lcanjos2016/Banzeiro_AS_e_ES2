import {collection,getDocs,orderBy,query} from "firebase/firestore";
import {getRiverLevels} from "../../services/riverService";
jest.mock("../../firebase",()=>({db:{name:"db"}}));
jest.mock("firebase/firestore",()=>({collection:jest.fn(),getDocs:jest.fn(),orderBy:jest.fn(),query:jest.fn()}));
describe("Regressão — consulta ao histórico de níveis do rio",()=>{
 beforeEach(()=>{jest.clearAllMocks();window.console.error=jest.fn();collection.mockReturnValue({path:"nivel_rio/Itacoatiara-AM/registros"});orderBy.mockReturnValue({order:"data-desc"});query.mockReturnValue({query:true});});
 test("busca, converte e respeita o limite configurado",async()=>{
  const docs=Array.from({length:6},(_,i)=>({id:`doc-${i}`,data:()=>({data:{toDate:()=>new Date(2026,0,i+1)},nivel:String(10+i)})}));
  getDocs.mockResolvedValue({docs});
  const result=await getRiverLevels("Itacoatiara-AM",5);
  expect(collection).toHaveBeenCalledWith({name:"db"},"nivel_rio","Itacoatiara-AM","registros");
  expect(orderBy).toHaveBeenCalledWith("data","desc");expect(result).toHaveLength(5);
  expect(result[0]).toEqual({id:"doc-0",data:new Date(2026,0,1),nivel:10});
 });
 test("retorna lista vazia quando Firestore falha",async()=>{getDocs.mockRejectedValue(new Error("falha"));await expect(getRiverLevels("Itacoatiara-AM")).resolves.toEqual([]);});
});