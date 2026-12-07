const request=require("supertest");
jest.mock("firebase-admin",()=>({initializeApp:jest.fn(),credential:{cert:jest.fn(()=>({credential:true}))},firestore:Object.assign(jest.fn(()=>null),{FieldValue:{serverTimestamp:jest.fn(()=>"server-timestamp")}})}));
process.env.SERVICE_ACCOUNT_PATH="./package.json";
const {createApp}=require("../index");
describe("Backend — listagem de alertas",()=>{test("lista alertas ordenados por data de criação",async()=>{
 const get=jest.fn().mockResolvedValue({docs:[{id:"1",data:()=>({text:"Rio subindo"})},{id:"2",data:()=>({text:"Chuva intensa"})}]});
 const orderBy=jest.fn(()=>({get}));const collection=jest.fn(()=>({orderBy}));
 const response=await request(createApp({collection})).get("/api/alerts").expect(200);
 expect(collection).toHaveBeenCalledWith("alerts");expect(orderBy).toHaveBeenCalledWith("createdAt","desc");
 expect(response.body).toEqual([{id:"1",text:"Rio subindo"},{id:"2",text:"Chuva intensa"}]);
});});
