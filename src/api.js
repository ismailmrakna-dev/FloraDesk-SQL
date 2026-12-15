import {critiquestock} from "./plants.js"
import { saveData } from "./storage.js"

const url='http://localhost:3000/plants'
export async function fetchData() {
    const res = await fetch("./plants.json")
    if(!res.ok){
     throw new Error(`Response Status: ${res.status}`)
    }
    const  data=await res.json()
    const plants= critiquestock(data.plants)
    saveData(plants)
    console.log("saveData succ")
    return plants
}
export async function fetchDataApi() {
    const res= await fetch(url)
    if(!res.ok){
     throw new Error(`Response Status: ${res.status}`)
    }
    const data=await res.json()
    return data.plants
}
