import { fetchData } from "./api.js"
import { loadData , loadVille, saveData} from "./storage.js"
import { gestionEtat , renderStats, renderWeather, renderAlertStock,renderDetail,renderPagination,renderCategoryOptions} from "./ui.js"
import { getWeather } from "./weather.js"
import { planStats, ajoutePlant, deletePlant , renderquantity, filterbyquantity} from "./plants.js"
import {combineFilters } from "./filters.js"


const notification=document.querySelector("#noti-message")
const plantsContainer = document.querySelector("#plant-Container")
const searchInput = document.querySelector("#plant-search")
const categorySelect = document.querySelector("#category-filter")
const stockSelect = document.querySelector("#stock-filter")
const sortSelect = document.querySelector("#sort-filter")
const orderSelect = document.querySelector("#order-filter")
const viewIventory=document.querySelector('#viewIventory')
//details plants
const modal = document.querySelector("#plant-modal")
const btnClose = document.querySelector("#close-modal")

/// weather containers
const cityInput = document.querySelector("#weather-city");
const searchBtn = document.querySelector("#weather-search-btn");
const message = document.querySelector("#weather-message");

let data = loadData();

if (!data) {
    try {
        data = await fetchData();
    } catch (error) {
        gestionEtat(notification,`"Failed to load plants:", ${error}`,"error")
        data = [];
    }
}

console.log(data)
renderAlertStock(data)

// render category
renderCategoryOptions(data)
const state = {
    category: "",
    stock: "",
    searchValue: "",
    sort:"",
    order: "asc",
    view:"grid"
}
ajoutePlant(data)
const weatherdy = loadVille();

if (!weatherdy) {
  try {
   const  weatherday = await getWeather("Safi");
    if (weatherday) {
        renderWeather(weatherday);
    }
  } catch (error) {
    gestionEtat(message,`"Failed to load default weather:", ${error}`,"error")
  }
}
if (weatherdy) {
        renderWeather(weatherdy);

    }

async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        message.textContent = "Please enter a city name.";
        gestionEtat(message,"Please enter a city name.","noResults")
        return;
    }
    try {
        searchBtn.disabled = true;
        gestionEtat(message,"Loading weather...","loading")
        const weather = await getWeather(city);
        
        if (!weather?.current || !weather?.daily?.data) {
            throw new Error("Weather data not found.");
        }

        renderWeather(weather);
        message.textContent = "";

    } catch (error) {
        gestionEtat(message, error.message || "Unable to load weather.","error")

    } finally {
        searchBtn.disabled = false;
    }
}
searchBtn.addEventListener("click", searchWeather);

async function init(){ 
renderPagination(combineFilters(data,state),20,state.view)
renderStats(planStats(data));
}
init()
// event buttons view change style 
let activeButton = viewIventory.querySelector(`[data-view="${state.view}"]`);

viewIventory.addEventListener("click",(e)=>{
   const btnView=e.target.closest("button")
   if(!btnView) return
   e.stopPropagation()
   activeButton.classList.remove("text-green-700", "shadow-sm","bg-white");
   activeButton.classList.add("text-gray-500");
   activeButton=btnView
   activeButton.classList.remove("text-gray-500");
   activeButton.classList.add("text-green-700", "shadow-sm","bg-white");
   console.log(btnView.dataset.view)
   state.view=btnView.dataset.view
   renderPagination(combineFilters(data,state),20,state.view)
   renderStats(planStats(data));
})


btnClose.addEventListener("click",()=>{
   modal.close()
})



// Event delegation for edit and delete buttons
plantsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    
    if(button){
    event.stopPropagation();  
    const id = button.dataset.id;
    const action = button.dataset.action;
    const plant = data.find(plant => plant.id === id);
    if(!plant){
        console.log("Plant not found:", id);
        return;
    }
    if (action === "edit") {
        ajoutePlant(data, "modify", plant);
        console.log("Edit plant:", id);
        
    }
      

    if (action === "delete") {
        deletePlant(data, id);
        console.log("Delete plant:", id);
        
    }
      renderPagination(combineFilters(data,state),20,state.view)
      renderStats(planStats(data))
   return}

     const card= event.target.closest(".group")
     if(card){
        event.stopPropagation();
        const id = card.dataset.id;
        const plant = data.find(pl=>pl.id===id)
        if (!plant) {
            console.log("Plant not found:", id)
            return
        }
        renderDetail(plant)
        return
     }
});
/// filters search and sort events
searchInput.addEventListener("input", (event) => {
    state.searchValue = event.target.value.trim();
    renderPagination(combineFilters(data,state),20,state.view)
});
categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
   renderPagination(combineFilters(data,state),20,state.view)





   
});
stockSelect.addEventListener("change", (event) => {
   
    state.stock = event.target.value.trim();
   renderPagination(combineFilters(data,state),20,state.view)
});
sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderPagination(combineFilters(data,state),20,state.view)
});
orderSelect.addEventListener("change", (event) => {
   state.order = event.target.value;
   renderPagination(combineFilters(data,state),20,state.view)
});

const arr=filterbyquantity(data,30)
renderquantity(arr)




