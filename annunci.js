// collegamento json
// 1. connettere il json al file JS attraverso una FETCH
// 2. collegamento .then con nome (response)

// catturare elemento genitore
let categoryWrapper = document.querySelector("#categoryWrapper");
// creare radiobutton per ogni singola categoria

let cardsWrapper = document.querySelector("#cardsWrapper");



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

array.sort((a, b)=> a.price - b.price);

cardsWrapper.innerHTML = "";


    array.forEach((annuncio)=>{
        let div = document.createElement("div");
        div.classList.add("col-md-4");
        div.innerHTML = `
        <div class="card  card-custom my-2 " >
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

})

// recap:
// filtro per categoria
//  creare per ogni categoria - radio button