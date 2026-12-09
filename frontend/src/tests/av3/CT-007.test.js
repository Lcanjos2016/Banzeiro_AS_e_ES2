import {getHourlyForecast} from "../../services/weatherService";
describe("CT-007 — previsão horária",()=>{
 beforeEach(()=>{global.fetch=jest.fn();});afterEach(()=>jest.restoreAllMocks());
 test("converte os campos de um período retornado pela API",async()=>{
  fetch.mockResolvedValue({json:jest.fn().mockResolvedValue({list:[{dt:1767225600,main:{temp:29.4},pop:0.63,wind:{speed:2.5},weather:[{description:"chuva moderada",icon:"10d"}]}]})});
  const forecast=await getHourlyForecast();
  expect(forecast).toHaveLength(1);
  expect(forecast[0]).toEqual(expect.objectContaining({temp:29,rainProbability:63,wind:9,description:"chuva moderada",icon:"10d"}));
 });
});