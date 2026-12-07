const request=require("supertest");
jest.mock("firebase-admin",()=>({initializeApp:jest.fn(),credential:{cert:jest.fn(()=>({credential:true}))},firestore:Object.assign(jest.fn(()=>null),{FieldValue:{serverTimestamp:jest.fn(()=>"server-timestamp")}})}));
process.env.SERVICE_ACCOUNT_PATH="./package.json";
const {createApp}=require("../index");
describe("Backend — Firestore indisponível",()=>{test("retorna erro 500 quando Firestore não está disponível",async()=>{
 const response=await request(createApp(null)).get("/api/alerts").expect(500);
 expect(response.body.error).toBe("Firestore nao inicializado");
});});
