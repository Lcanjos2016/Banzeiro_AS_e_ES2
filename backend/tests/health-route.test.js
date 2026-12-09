const request=require("supertest");
jest.mock("firebase-admin",()=>({initializeApp:jest.fn(),credential:{cert:jest.fn(()=>({credential:true}))},firestore:Object.assign(jest.fn(()=>null),{FieldValue:{serverTimestamp:jest.fn(()=>"server-timestamp")}})}));
process.env.SERVICE_ACCOUNT_PATH="./package.json";
const {createApp}=require("../index");
describe("Backend — rota de saúde",()=>{test("responde que o backend está disponível",async()=>{await request(createApp()).get("/").expect(200).expect("Banzeiro backend OK");});});
