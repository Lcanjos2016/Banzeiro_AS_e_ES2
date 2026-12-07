const request=require("supertest");
jest.mock("firebase-admin",()=>({initializeApp:jest.fn(),credential:{cert:jest.fn(()=>({credential:true}))},firestore:Object.assign(jest.fn(()=>null),{FieldValue:{serverTimestamp:jest.fn(()=>"server-timestamp")}})}));
process.env.SERVICE_ACCOUNT_PATH="./package.json";
const {createApp}=require("../index");
describe("Backend — criação de alerta",()=>{test("cria alerta com texto e timestamp do servidor",async()=>{
 const add=jest.fn().mockResolvedValue({id:"alerta-1"});const collection=jest.fn(()=>({add}));
 const response=await request(createApp({collection})).post("/api/alerts").send({text:"Nivel critico"}).expect(200);
 expect(collection).toHaveBeenCalledWith("alerts");expect(add).toHaveBeenCalledWith(expect.objectContaining({text:"Nivel critico"}));
 expect(response.body).toEqual({id:"alerta-1"});
});});
