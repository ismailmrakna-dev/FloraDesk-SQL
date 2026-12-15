import { renderPlants ,gestionEtat  } from "./ui.js"
import { saveData} from "./storage.js";
const notification=document.querySelector("#noti-message")
export function ajoutePlant(arr, task = 'ajoute', objet = null) {
    const form = document.querySelector("#add-plant form")
    const titleForm = document.querySelector("#head-form")
    const {
            plantName,
            scientificName,
            category,
            exposure,
            quantity,
            plantImg,
            unitPrice
        } = form.elements;

    titleForm.textContent = 'Add a new plant'
    if (task === 'modify' && objet !== null) {
            titleForm.textContent = 'Edit a plant'
            fillForm(form, objet)
        }
    form.addEventListener("submit", (event) => {
        event.preventDefault()
        clearError()

        let isValid = true
        const regexNom = /^[a-zA-ZÀ-ÿ\s'-]{2,}$/
        const regexNum = /^[0-9]+$/
        const regexImg = /^https?:\/\/.+$/
        // plantName validation
        if (task === 'modify' && plantName.value !== objet.name && seacrhPlantNom(arr, plantName.value)) {
            if (seacrhPlantNom(arr, plantName.value)) {
                showError(plantName, "Name is Already Exist")
                isValid = false
                return
                
            }
        }
        if (task === 'ajoute' && seacrhPlantNom(arr, plantName.value)) {
            isValid = false
            showError(plantName, "Name is already exist")
            return
            
        }
        if (!regexNom.test(plantName.value)) {
            isValid = false
            showError( plantName , "Name plant is Not Valid")
            return
           
        }
       
       // scientificName validation
        if (!regexNom.test(scientificName.value )) {
            isValid = false
            showError(scientificName, "Scientific Name is Not Valid")
            return
            
        }
        else if (task === 'modify' && scientificName.value !== objet.scientificName && seacrhPlantScientificNom(arr, scientificName.value)) {
                showError(scientificName, "Scientific Name is Already Exist")
                isValid = false
                return
                
        }
        else if (task === 'ajoute' && seacrhPlantScientificNom(arr, scientificName.value)) {
            isValid = false
            showError(scientificName, "Scientific Name is already exist")
            return
            
        }
        // category and exposure validation
        if (category.value === "") {
            isValid = false
            showError(category, "Select One Category")
            return
            
        }
        if (exposure.value === "") {
            isValid = false
            showError(exposure, "Select One Exposure")
            return
           
        }

        if (!regexNum.test(quantity.value)) {
            isValid = false
            showError(quantity, "Enter a Number Valid")
            return
            
        }
        if (!regexNum.test(unitPrice.value)) {
            isValid = false
            showError(unitPrice, "Enter a Number Valid")
            return
            
        }
        if (!regexImg.test(plantImg.value)) {
            showError(plantImg, "Enter a Link Valid(https://")
            return
        }
        if (isValid && task === "ajoute") {
            const obj = {
                id: `p_${Date.now().toString().slice(0, 10)}`,
                name: plantName.value,
                scientificName: scientificName.value,
                category: category.value,
                exposition: exposure.value,
                watering: "Faible",
                quantity: Number(quantity.value),
                price: Number(unitPrice.value),
                image: plantImg.value
            }
            arr.push(obj)
            arr=critiquestock(arr)
            saveData(arr)
            alert("Créature ajoutée avec succès !");
            gestionEtat(notification,`"Plante ajoutée avec succès  !" ${obj.name}`,"success")
            renderPlants(arr)
            clearError()
            form.reset()
        }
        else if (isValid && task === "modify") {
            objet = {
                id: objet.id,
                name: plantName.value,
                scientificName: scientificName.value,
                category: category.value,
                exposition: exposure.value,
                watering: "Faible",
                quantity: Number(quantity.value),
                price: Number(unitPrice.value),
                image: plantImg.value
            }
            const index = arr.findIndex(pl => pl.id === objet.id)
            arr[index] = objet
            arr=critiquestock(arr)
            gestionEtat(notification,`"Plante Modifier avec succès !" ${arr[index].name}`,"success")
            saveData(arr)
            renderPlants(arr)
            clearError()
            form.reset()
        }
    })
}

function fillForm(form, plant) {

    form.elements.plantName.value = plant.name
    console.log(form.elements.plantName.value)
    form.elements.scientificName.value = plant.scientificName
    console.log(form.elements.scientificName.value)
    form.elements.category.value = plant.category.trim().split(" ").join("-")
    console.log(form.elements.category.value)
    form.elements.exposure.value = plant.exposition.trim().split(" ").join("-")
    console.log(form.elements.exposure.value)
    form.elements.plantImg.value = plant.image
    console.log(form.elements.plantImg.value)
    form.elements.quantity.value = plant.quantity
    console.log(form.elements.quantity.value)
    form.elements.unitPrice.value = plant.price
    console.log(form.elements.unitPrice.value)
}
export function planStats(liste) {
    let totChiffres = liste.reduce((somme, plant) => somme + (plant.quantity * plant.price), 0)
    let total = liste.reduce((somme, plant) => somme + plant.quantity, 0)
    let typesInIven = liste.filter(plant => plant.quantity > 0).length
    return {
        references: typesInIven,
        quantityTotal: total,
        chiffres: totChiffres
    }

}
function seacrhPlantNom(data, searchValue) {
    return data.some(plant => plant.name.toLowerCase() === searchValue.trim().toLowerCase())
}
function seacrhPlantScientificNom(data, searchValue) {
    return data.some(plant => plant.scientificName.toLowerCase() === searchValue.trim().toLowerCase())
}
function showError(input, message) {
    const errorSpan = input.parentElement.querySelector(".error-message");
    console.log(errorSpan)
    errorSpan.textContent = `${message}`;
    errorSpan.style.color = "#ff4d4d";
}

function clearError() {
    document.querySelectorAll(".error-message").forEach(span => {
        span.textContent = "";
    });
}
export function deletePlant(arr, plantId) {
    const index = arr.findIndex(pl => pl.id === plantId)
    if (confirm(`Voulez vous de supprimer cette plante " ${arr[index].name} "`)) {
        arr.splice(index, 1)
        saveData(arr)
        gestionEtat(notification,`"Plante Suprimmer avec succès !" ${arr[index].name}`,"success")
    }
}
export function critiquestock(data){
    return data.map(pl=>{
        if(pl.quantity===0){
            pl.stock=["Repture","bg-gray-100 text-gray-600"]
            return pl
        }
        else if(pl.quantity <= 5){
            pl.stock=["Critical Stock","bg-red-100 text-red-700"]
            return pl
        }
        else if(pl.quantity < 10){
            pl.stock=["Low Stock","bg-amber-100 text-amber-700"]
            return pl
        }
        else {
            pl.stock=["In Stock","bg-green-100 text-green-700"]
            return pl
        }
    })
}


/// mise en  sti
export function filterbyquantity(arr,quant=60){
    return arr.filter(pl=>pl.quantity>quant)
}
export function renderquantity(arr){
    const alertquant= document.querySelector("#alert-container")
    alertquant.innerHTML=""
    arr.forEach(pl=>{
        const art=document.createElement("div")
        art.className="flex items-center gap-3"
        art.innerHTML=`<div
                                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="1.8">
                                        <path d="M12 3v18M5 12h14" />
                                        <path d="M12 3c-5 3-7 7-7 9a7 7 0 0 0 14 0c0-2-2-6-7-9z" />
                                    </svg>
                                </div>
                                <div class="min-w-0 flex-1">
                                    <p class="truncate text-sm font-semibold text-slate-800">${pl.name}</p>
                                    <p class="text-xs text-slate-400">Only ${pl.quantity} units left</p>
                                </div>
                                <span class="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
                                    ${pl.stock[0]}
                                </span>`
                        alertquant.append(art)        
    })
   
}