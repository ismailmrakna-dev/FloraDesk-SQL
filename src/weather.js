import { saveVille } from "./storage.js";
export async function getCordonneVille(ville) {
    const url= `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`;
    const res=await fetch(url)
    if(!res.ok){
        throw new Error(`Response Status: ${res.status}`)
    }
    const data= await res.json()
    if(!data.results || data.results.length===0){
        throw new Error("Ville Introuvable")
    }
    return {
        latitude: data.results[0].latitude,
        long: data.results[0].longitude,
        name: data.results[0].name
    }
}
export async function getWeatherVille(latitude, long) {
    const url= `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m&timezone=auto`
    const res=await fetch(url)
    if(!res.ok){
        throw new Error(`Response Status: ${res.status}`)
    }
    const data= await res.json()
    return data.current
}
export async function weatherVille(ville) {
   try{
    const {latitude,long, name}=await getCordonneVille(ville)
    const weather=await getWeatherVille(latitude,long)
    weather.location=ville
    return weather
    
   }catch(error){
    console.log(error.message)
   }

}

const API_KEY = "vcvf2fgmozsndkjsti6iz69leohxnw5y4ix5c8t1"
const BASE_URL = "https://www.meteosource.com/api/v1/free"

export async function getWeather(city) {
    const url = new URL(`${BASE_URL}/point`)
    url.searchParams.set("place_id", city)
    url.searchParams.set("sections", "current,hourly,daily")
    url.searchParams.set("language", "en")
    url.searchParams.set("timezone", "auto")
    url.searchParams.set("units", "metric")
    url.searchParams.set("key", API_KEY)
    const res = await fetch(url)
    if (!res.ok) {
        throw new Error(`Response Status: ${res.status}`)
    }
    const data = await res.json()
    data.location=city
    saveVille(data)
    return data
}