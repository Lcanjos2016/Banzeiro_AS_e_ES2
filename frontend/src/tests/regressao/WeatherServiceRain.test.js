import {getWeather} from "../../services/weatherService";
describe("Regressão — ausência do campo de chuva",()=>{
 beforeEach(()=>{global.fetch=jest.fn();});afterEach(()=>jest.restoreAllMocks());
 test("usa zero quando a API não retorna dados de chuva",async()=>{
  fetch.mockResolvedValue({json:jest.fn().mockResolvedValue({name:"Itacoatiara",main:{temp:27,humidity:70,temp_max:30,temp_min:23},wind:{speed:2},weather:[{description:"nublado",icon:"03d"}]})});
  const weather=await getWeather();expect(weather.rain).toBe(0);
 });
});