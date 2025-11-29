
let nav = document.querySelector("#nav");

let navLink = document.querySelectorAll(".nav-link");

let imgLogo = document.querySelector(".img-logo");

// nav scroll change color
window.addEventListener("scroll", ()=>{
    let scrolled =  window.scrollY;
    if(scrolled > 0){

        nav.classList.add("nav-custom2");
        changeNavbar("logoW", "rgb(255,255,255)" , "rgb(240, 200, 114)")

    }else{
        nav.classList.remove("nav-custom2");
        changeNavbar("logoB" , "rgb(8,8,8)" , "rgb(240, 200, 114)")
    }

} )


function changeNavbar(logo , color1 , color2) {
    imgLogo.src = `http://127.0.0.1:5500/media/${logo}.png`;
         navLink.forEach( (link)=>{
            link.style.color = color1
            link.addEventListener("mouseenter", ()=>{
                link.style.color = color2;
            })
            link.addEventListener("mouseleave", ()=>{
                link.style.color = color1;
            })
        })
}



// carusel

let primoNumero = document.querySelector("#primoNumero");
let secondoNumero = document.querySelector("#secondoNumero");
let terzoNumero = document.querySelector("#terzoNumero");



function createInterval(number, element , timing){ 

let counter = 0;
let interval = setInterval(()=>{
    if(counter < number){
        counter++
        element.innerHTML = counter;
    }else{
        clearInterval(interval);
    }
}, timing)

}


// counter

let confirm = false;
let observer = new IntersectionObserver(( entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting  && confirm == false){
            createInterval(1000 , primoNumero , 10);
            createInterval(2000 , secondoNumero , 5);
            createInterval(100 , terzoNumero , 100);
            confirm = true;

        }
    } )
})
observer.observe(primoNumero) 

// cards

let cardWrapper = document.querySelector("#cardWrapper");

let productCards = [

    {
        image : "https://picsum.photos/300",
        price: "150 €",
        title : "Prodotto 1",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/301",
        price: "150 €",
        title : "Prodotto 2",
        description: "lorem lorem"

    },

     {
        image : "https://picsum.photos/303",
        price: "150 €",
        title : "Prodotto 3",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/304",
        price: "150 €",
        title : "Prodotto 4",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/305",
        price: "150 €",
        title : "Prodotto 5",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/306",
        price: "150 €",
        title : "Prodotto 6",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/307",
        price: "150 €",
        title : "Prodotto 7",
        description: "lorem lorem"

    },
     {
        image : "https://picsum.photos/308",
        price: "150 €",
        title : "Prodotto 8",
        description: "lorem lorem"

    },

]

productCards.forEach((prodotto)=>{
        let div = document.createElement("div");
        div.classList.add("col-12", "col-md-3");
        div.innerHTML = 
        `
             <div class="card mt-3" style="width: 18rem;">
                 <img src= ${prodotto.image} class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${prodotto.title}</h5>
                        <h5 class="card-title">${prodotto.price}</h5>
                        <p class="card-text">${prodotto.description}</p>
                        <button class="btn btn-custom">Scopri di più</button>
                    </div>
            </div>
        
        `
        cardWrapper.appendChild(div);
    
}  )