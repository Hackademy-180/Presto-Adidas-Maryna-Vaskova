// collegamento json
// 1. connettere il json al file JS attraverso una FETCH
// 2. collegamento .then con nome (response)

// catturare elemento genitore
let categoryWrapper = document.querySelector("#categoryWrapper");
// creare radiobutton per ogni singola categoria

let cardsWrapper = document.querySelector("#cardsWrapper");




let priceInput = document.querySelector("#priceInput")
let priceNumber = document.querySelector("#priceNumber")
let wordInput = document.querySelector("#wordInput")




fetch("./Annunci.json").then((response)=> response.json()).then((data)=>{
    console.log(data);

    // partendo dall array datami serve creare un array di sole categorie + radiobutton per ogni singola categoria
//   clonare array originale (array DATA) con .map
// let categoies - ha dei doppioni - elliminare i doppioni
// forEach()
// if/else dobbiamo controllare i singoli elementi
// Push() per caricare elementi
    

function setCategoryFilter() {

    let categories = data.map( (annuncio)=> annuncio.category )
    let uniqueCategory = [];
    categories.forEach(( categoria)=> {
        if(!uniqueCategory.includes(categoria)) {
            uniqueCategory.push(categoria);
        }
    }
    )
console.log(uniqueCategory);

uniqueCategory.forEach( (categoria)=>{
    let div = document.createElement("div");
    div.classList.add("form-check");
    div.innerHTML = `
    <input class="form-check-input" type="radio" name="category" id="${categoria}">
    <label class="form-check-label" for="${categoria}">
    ${categoria}
    </label>
    `
    categoryWrapper.appendChild(div);

})

}
setCategoryFilter();


function showCards(array) {

array.sort((a, b)=> b.price - a.price);

cardsWrapper.innerHTML = "";


    array.forEach((annuncio)=>{
        let div = document.createElement("div");
        div.classList.add("col-12", "col-sm-6", "col-lg-4");
        div.innerHTML = `
        <div class="card  card-custom my-2" >
        <img src=${annuncio.image} class="card-img-top" alt="...">
        <div class="card-body">
        <h5 class="card-title">${annuncio.name}</h5>
        <p> ${annuncio.price}</p>
        <p> ${annuncio.category}</p>
        <a href="#" class="btn btn-primary">Acquista</a>
        </div>
        </div>
        `
        cardsWrapper.appendChild(div)
    })

}

// showCards(data);

// filtro categorie con radiobutton
let radios = document.querySelectorAll(".form-check-input");
console.log(radios);

// i radiobutton hanno una caratteristica, se questi soo checkati allora dovra farmi vedere card del prodotti selezionati  

function filterByCategory() {
    
    // find() - 
    //  array.from() -
    let checked = Array.from(radios).find((button)=> button.checked);
    console.log(checked);

    let categoria = checked.id;

    if(categoria != "all"){
        let filtered = data.filter((annuncio)=> annuncio.category == categoria)
        showCards(filtered);
    }else{
        showCards(data);
    }


    // devo salvare dentro var solo il radibutton checkato, devo aplicare un filter solo all elemento checkato
    

}
filterByCategory()

radios.forEach( (button)=> {
    button.addEventListener( "click", ()=>{
        filterByCategory();
    })
})

// range
function setPriceInput(){
let maxPrice = data[0].price;
priceInput.max = maxPrice;
priceInput.value = maxPrice;
priceNumber.innerHTML = maxPrice;

let dataReverse = data.reverse()
let minPrice = dataReverse[0].price
priceInput.min = Math.ceil(+minPrice);

}
setPriceInput();

//  il prezzo min e 12.99 , max 364.99 - conseguenza il prodotto di 365 euro non si vedeva.
// 365.99 => 365 con il Math.ceil, la risultante del Math.ceil non e il prodotto piu grande del mio array data
// 

priceInput.addEventListener("input", ()=>{
    priceNumber.innerHTML = priceInput.value;
    filterByPrice();
})

function filterByPrice(){
    // let filtered = data.filter( (annuncio)=> Number(annuncio.price) <= (priceInput.value))
     let filtered = data.filter( (annuncio)=> +annuncio.price <= Math.ceil(+priceInput.value))
    showCards(filtered);
}


wordInput.addEventListener("input", ()=>{
    filterByWord();
    
})

// toLowerCase or toUpperCase - metodi delle stringhe

function filterByWord() {

let filtered = data.filter( (annuncio)=> 
    annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase() ))
showCards(filtered)
}



})

// fine fetch
