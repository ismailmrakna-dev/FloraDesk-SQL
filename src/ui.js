export function renderPlants(arr,forme='table'){
    
    const tableview=document.querySelector("#table-view")
    const tableBody=document.querySelector("#table-body")
    const gridview=document.querySelector("#cards-view")
    
    if(forme==='table'){
        gridview.innerHTML=""
        tableBody.innerHTML=""
        tableview.classList.remove("hidden")
        if(arr.length===0){
             gestionEtat(tableBody,"No plants exist in this parts","noResults")
         }
    }
    if(forme==='grid'|| forme==='list'){
      gridview.innerHTML=""
      tableview.classList.add("hidden")
      if(arr.length===0){
             gestionEtat(gridview,"No plants exist in this parts","noResults")
         }

    }
    
    arr.forEach(elem => {
        if (forme==='table'){
        const plant=document.createElement("tr")
        plant.className='group transition hover:bg-slate-50/70'
        plant.dataset.id= `${elem.id}`
        plant.innerHTML=`<td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="flex h-11 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-2xl">
                                               <img class="w-full h-full rounded-xl" src=" ${elem.image}" alt="">
                                            </div>
                                            <div>
                                                <p class="text-sm font-semibold text-slate-800">${elem.name}</p>
                                                <p class="mt-0.5 text-xs text-slate-400">${elem.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-4 py-4">
                                        <span class="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-700">${elem.category}</span>
                                    </td>
                                    <td class="px-4 py-4 text-sm text-slate-500">${elem.exposition}</td>
                                    <td class="px-4 py-4 text-sm font-semibold text-slate-800">${elem.quantity}</td>
                                    <td class="px-4 py-4 text-sm text-slate-600">${elem.price}</td>
                                    <td class="px-4 py-4">
                                        <span class="inline-flex items-center rounded-full px-3 py-1text-xs font-semibold ${elem.stock[1]}">
                                            ${elem.stock[0]}
                                        </span>
                                    </td>
                                    
                                    `
                                    const td = document.createElement("td")
                                    const buttonedit = document.createElement("button")
                                    const buttondelete = document.createElement("button")
                                    td .className = " flex items-center gap-2 px-4 py-4"
                                    buttonedit.className = "rounded px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                                    buttonedit.textContent = "Edit"
                                    buttondelete.className = "rounded px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-100"
                                    buttondelete.textContent = "Delete"
                                    buttonedit.dataset.id = elem.id
                                    buttonedit.dataset.action = "edit"
                                    buttondelete.dataset.action = "delete"
                                    buttondelete.dataset.id = elem.id
                                    td.append(buttonedit, buttondelete)
                                    plant.append(td)

        tableBody.append(plant) 
        }  



        else if (forme === 'list'){
        const plant=document.createElement("article")
        plant.className='group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
        plant.dataset.id= `${elem.id}`
        plant.innerHTML=`
  <!-- Image + Category -->
  <div class="relative h-48 overflow-hidden bg-gray-100">
    <img
      src="${elem.image}"
      alt="${elem.name}"
      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <!-- Category -->
    <span
      class="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur"
    >
      ${elem.category}
    </span>

    <!-- Stock status -->
    <span
      class="absolute right-4 top-4 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700"
    >
      Low stock
    </span>
  </div>

  <!-- Card Content -->
  <div class="p-5">

    <!-- Plant name -->
    <div class="mb-4">
      <h3 class="text-xl font-bold text-gray-900">
        ${elem.name} ls
      </h3>

      <p class="mt-1 text-sm text-gray-500">
        ${elem.scientificName}
      </p>
    </div>

    <!-- Unit + Price -->
    <div class="grid grid-cols-2 gap-3 border-y border-gray-100 py-4">

      <div>
        <p class="text-xs font-medium uppercase tracking-wide text-gray-400">
          Unit
        </p>

        <p class="mt-1 font-semibold text-gray-800">
          ${elem.quantity}
        </p>
      </div>

      <div>
        <p class="text-xs font-medium uppercase tracking-wide text-gray-400">
          Price
        </p>

        <p class="mt-1 text-lg font-bold text-emerald-700">
          ${elem.price}
        </p>
      </div>

    </div>

    <!-- Plant information -->
    <div class="space-y-3 py-4">

      <!-- Exposure -->
      <div class="flex items-center gap-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              stroke-linecap="round"
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
            />
          </svg>
        </div>

        <div>
          <p class="text-xs text-gray-400">Exposure</p>
          <p class="text-sm font-medium text-gray-700">
            ${elem.exposition}
          </p>
        </div>
      </div>

      <!-- Hydration -->
      <div class="flex items-center gap-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3s-7 7.2-7 12a7 7 0 0 0 14 0c0-4.8-7-12-7-12z"
            />
          </svg>
        </div>

        <div>
          <p class="text-xs text-gray-400">Hydration</p>
          <p class="text-sm font-medium text-gray-700">
            Moderate
          </p>
        </div>
      </div>

      <!-- Daily water -->
      <div class="flex items-center gap-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M7 3h10l1 18H6L7 3z"
            />
            <path
              stroke-linecap="round"
              d="M8 8h8"
            />
          </svg>
        </div>

        <div>
          <p class="text-xs text-gray-400">Daily water</p>
          <p class="text-sm font-medium text-gray-700">
            250 ml / day
          </p>
        </div>
      </div>

    </div>

    <!-- Stock quantity -->
    <div class="mb-4 rounded-xl bg-gray-50 p-3">
      <div class="flex items-center justify-between">
        <span class="inline-flex items-center rounded-full px-3 py-1text-xs font-semibold ${elem.stock[1]}">
                                            ${elem.stock[0]}
        </span>

        <span class="text-sm font-bold ${elem.stock[1]}">
          ${elem.quantity} plants
        </span>
      </div>

      <div class="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
        <div class="h-full w-[20%] rounded-full bg-red-500"></div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center justify-center gap-2">

        <button
            type="button"
            data-action="edit"
            data-id="${elem.id}"
            class="rounded-md bg-blue-50 px-3 py-1.5
                   text-xs font-semibold text-blue-700
                   hover:bg-blue-600 hover:text-white
                   transition-colors">
            Edit
        </button>

        <button
            type="button"
            data-action="delete"
            data-id="${elem.id}"
            class="rounded-md bg-red-50 px-3 py-1.5
                   text-xs font-semibold text-red-600
                   hover:bg-red-600 hover:text-white
                   transition-colors">
            Delete
        </button>

    </div>

  </div>
`


        gridview.append(plant) 
        }   
    else if (forme==='grid'){
        const plant=document.createElement("article")
        plant.className='group overflow-hidden rounded-2xl border border-[#E5EAE2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md'
        plant.dataset.id= `${elem.id}`
        plant.innerHTML=`
    <div class="relative h-48 bg-[#F0F4EC]">
        <img
            src="${elem.image}"
            alt="${elem.name}"
            class="h-full w-full object-cover"
        >

        <!-- Critical stock badge -->
        <span class="absolute right-3 top-3 rounded-full bg-red-100 px-3 py-1 ${elem.stock[1]}">
            ${elem.stock[0]}
        </span>
    </div>

    <!-- Plant information -->
    <div class="space-y-3 p-5">

        <div>
            <h3 class="text-lg font-bold text-[#263B2D]">
                ${elem.name}
            </h3>

            <p class="text-sm italic text-gray-500">
                ${elem.scientificName}
            </p>
        </div>

        <div class="flex flex-wrap gap-2">
            <span class="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                ${elem.category}
            </span>

            <span class="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">
                ${elem.exposition}
            </span>
        </div>

        <div class="grid grid-cols-2 gap-3 border-t border-[#E5EAE2] pt-3">

            <div>
                <p class="text-xs text-gray-500">Quantity</p>
                <p class="font-semibold text-[#263B2D]">${elem.quantity} units</p>
            </div>

            <div>
                <p class="text-xs text-gray-500">Unit price</p>
                <p class="font-semibold text-[#263B2D]">${elem.price} DH</p>
            </div>

        </div>

        <div class="flex items-center justify-center gap-2">

        <button
            type="button"
            data-action="edit"
            data-id="${elem.id}"
            class="rounded-md bg-blue-50 px-3 py-1.5
                   text-xs font-semibold text-blue-700
                   hover:bg-blue-600 hover:text-white
                   transition-colors">
            Edit
        </button>

        <button
            type="button"
            data-action="delete"
            data-id="${elem.id}"
            class="rounded-md bg-red-50 px-3 py-1.5
                   text-xs font-semibold text-red-600
                   hover:bg-red-600 hover:text-white
                   transition-colors">
            Delete
        </button>

    </div>
    </div>

`
        gridview.append(plant) 
        }                      
    });
}

export function gestionEtat(cantainer, message, type="empty"){
    const styles = {
        empty: "bg-gray-50 text-gray-600 border-gray-200",
        error: "bg-red-50 text-red-700 border-red-200",
        loading: "bg-blue-50 text-blue-700 border-blue-200",
        noResults: "bg-amber-50 text-amber-700 border-amber-200",
        success: "bg-emerald-50 text-emerald-700 border-emerald-200"
    };
    const msg=document.createElement("p")
    msg.className=`
        w-full
        rounded-xl
        border
        px-6
        py-8
        text-center
        text-sm
        font-medium
        sm:text-base
        ${styles[type] || styles.empty}
    `
    msg.textContent=message
    cantainer.innerHTML=""
    cantainer.append(msg)
}
// render statistics
export function renderStats(stats){
   const references=document.querySelector("#stats-references")
   const quantity=document.querySelector("#stats-quantity")
   const chiffres=document.querySelector("#stats-chiffres")
   const newPlants=document.querySelector("#stats-new")
   references.textContent=stats.references
   quantity.textContent=stats.quantityTotal
   chiffres.textContent=stats.chiffres
   newPlants.textContent=`+${Math.floor(stats.references*0.08)} new`
}


export function renderWeather(weather) {
    const current = weather.current;

    const icons = {
        sunny: "☀️",
        mostly_sunny: "🌤️",
        partly_sunny: "⛅",
        partly_clear: "🌤️",
        clear: "☀️",
        mostly_clear: "🌙",
        cloudy: "☁️",
        mostly_cloudy: "🌥️",
        fog: "🌫️",
        rain: "🌧️",
        snow: "❄️",
        thunderstorm: "⛈️"
    };

    // Current weather
    document.querySelector("#weather-location").textContent =
        weather.location

    document.querySelector("#weather-temperature").textContent =
        Math.round(current.temperature);

    document.querySelector("#weather-description").textContent =
        current.summary;

    document.querySelector("#weather-cloud").textContent =
        `${current.cloud_cover}%`;

    document.querySelector("#weather-wind").textContent =
        `${current.wind.speed}`;

    document.querySelector("#weather-rain").textContent =
        `${current.precipitation.total} mm`;

    document.querySelector("#weather-direction").textContent =
        current.wind.dir;

    const currentIcon = current.summary
        .toLowerCase()
        .replaceAll(" ", "_");

    document.querySelector("#weather-icon").textContent =
        icons[currentIcon] || "🌤️";

    // Date
    const date = weather.hourly?.data?.[0]?.date;

    document.querySelector("#weather-date").textContent =
        date ? new Date(date).toLocaleDateString() : "Current conditions";

}


export function selectCategory(arr){
  let obj={}
    arr.map(elem=>{
        if(obj[elem.category]){
            obj[elem.category].push(elem)
        } else {
            obj[elem.category]=[elem]
        }
    })
    return obj
}
export function renderCategoryOptions(arr){
    const categorySelect = document.querySelector("#category-filter")
    categorySelect.innerHTML=`<option value="">Select category</option>`
    const categories=selectCategory(arr)
    Object.keys(categories).forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.append(option);
    });
}
export function renderAlertStock(data){
  const alertCrt=document.querySelector("#alert-container")
  const numAlert= document.querySelector("#num-alert")
  let cmp=0
  alertCrt.innerHTML=""
  data.filter(pl=>pl.stock[0]==="Critical Stock"||pl.stock[0]==="Repture").forEach(elem=>{
    cmp++
    const alert=document.createElement('div')
    alert.className="flex items-center gap-3"
    alert.innerHTML=`
                                <div
                                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                                    <img class="w-full h-full rounded-xl" src=" ${elem.image}" alt="">
                                </div>
                                <div class="min-w-0 flex-1">
                                    <p class="truncate text-sm font-semibold text-slate-800">${elem.name}</p>
                                    <p class="text-xs text-slate-400">Only ${elem.quantity} units left</p>
                                </div>
                                <span class="inline-flex items-center rounded-full px-3 py-1text-xs font-semibold ${elem.stock[1]}">
                                            ${elem.stock[0]}
                                </span>
                            `
                    alertCrt.append(alert)        
  })
  numAlert.textContent=cmp
}
export function renderPagination(data,numPage,view){
  const btnNext=document.querySelector("#next-btn")
  const btnperv=document.querySelector("#prev-btn")
  const btnNum=document.querySelector("#page-btn")
  const btnContainer=document.querySelector("#pagination-container")
  const pagesof=document.querySelector('#pagesof')
  // initial creating
  let currentPage=1  
  let startpage=0
  let endPage=startpage+numPage
  let pages =Math.ceil(data.length/numPage)
  let copy=data.slice(startpage,endPage)
  renderPlants(copy,view)
  btnNum.textContent=currentPage
  pagesof.innerHTML=`Showing <span class="font-semibold text-slate-600">${currentPage}</span> of
                    <span class="font-semibold text-slate-600">${pages}</span> plants`
   if(currentPage<=1) {
     btnperv.disabled=true
     btnperv.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
  if(currentPage>=pages) {
     btnNext.disabled=true
     btnNext.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
 /// event pagination
  btnContainer.addEventListener("click",(e)=>{
    const btnClk=e.target.closest("button")
    if(!btnClk) return
    if(currentPage>1 && currentPage<pages){
    btnNext.disabled=false
    btnperv.disabled=false
    btnperv.classList.remove("disabled:opacity-40", "disabled:cursor-not-allowed")
    btnNext.classList.remove("disabled:opacity-40", "disabled:cursor-not-allowed")

   }
   if(currentPage<=1) {
     btnperv.disabled=true
     btnperv.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
  if(currentPage>=pages) {
     btnNext.disabled=true
     btnNext.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
    if(btnClk.dataset.action==="next" && !btnNext.disabled) {
    startpage+=numPage
    endPage=startpage + numPage 
    console.log(startpage,endPage)
    copy=data.slice(startpage,endPage)
    console.log(copy)
    renderPlants(copy,view)
    currentPage++
    btnNum.textContent=currentPage
    pagesof.innerHTML=`Showing <span class="font-semibold text-slate-600">${currentPage}</span> of
                    <span class="font-semibold text-slate-600">${pages}</span> plants`
   }
   if(btnClk.dataset.action==="previous" && !btnperv.disabled){
    startpage -= numPage
    endPage=endPage-numPage 
    copy=data.slice(startpage,endPage)
    renderPlants(copy,view)
    currentPage--
    btnNum.textContent=currentPage
    pagesof.innerHTML=`Showing <span class="font-semibold text-slate-600">${currentPage}</span> of
                    <span class="font-semibold text-slate-600">${pages}</span> plants`
   }
   if(currentPage<=1) {
     btnperv.disabled=true
     btnperv.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
  if(currentPage>=pages) {
     btnNext.disabled=true
     btnNext.classList.add("disabled:opacity-40", "disabled:cursor-not-allowed")
  }
  }) 
}
export function renderDetail(plant){
   const modal = document.querySelector("#plant-modal");
   document.querySelector("#modal-id").textContent =`REFERENCE: ${plant.id}`;
   document.querySelector("#modal-plant-name").textContent = `${plant.name}`;
   document.querySelector("#modal-scientific-name").textContent = `${plant.scientificName}`;
   document.querySelector("#modal-quantity").textContent = ` ${plant.quantity}`;
   const image= document.querySelector("#modal-image")  
   image.src=plant.image
   image.alt=plant.src   
   document.querySelector("#modal-scientific-name").textContent = `${plant.scientificName}`; 
   document.querySelector("#modal-category").textContent = plant.category;  
   document.querySelector("#modal-watering").textContent=plant.watering 
   document.querySelector("#modal-exposure").textContent = plant.exposition; 
   document.querySelector("#modal-price").textContent =`${plant.price} DH`
   document.querySelector("#modal-total").textContent =`${plant.price*plant.quantity} DH`
   const stock=document.querySelector("#modal-stock");
   stock.className=plant.stock[1]
   stock.textContent=plant.stock[0]
   console.log(modal);
   console.log(modal.tagName);
   console.log(plant)
   modal.showModal();                 
}