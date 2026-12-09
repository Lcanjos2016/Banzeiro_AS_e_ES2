import {getWeather} from "../../services/weatherService";
describe("CT-006 — consulta meteorológica",()=>{
 beforeEach(()=>{global.fetch=jest.fn();});afterEach(()=>jest.restoreAllMocks());
 test("normaliza os campos meteorológicos retornados pela API",async()=>{
  fetch.mockResolvedValue({json:jest.fn().mockResolvedValue({name:"Itacoatiara",main:{temp:28.6,humidity:82,temp_max:31.2,temp_min:24.4},rain:{"1h":12},wind:{speed:3},weather:[{description:"chuva leve",icon:"10d"}]})});
  await expect(getWeather()).resolves.toEqual({city:"Itacoatiara",temp:29,humidity:82,rain:12,wind:11,max:31,min:24,description:"chuva leve",icon:"10d"});
 });
});