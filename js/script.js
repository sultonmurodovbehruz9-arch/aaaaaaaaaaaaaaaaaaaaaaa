const product = {
    crazy:{
        name: "crazy",
        price: 31000,
        amout: 0,
        get Sum(){
            return this.price * this.amout
        },
    },
     light:{
        name: "light",
        price: 26000,
        amout: 0,
        get Sum(){
            return this.price * this.amout
        },
    },
     cheeseburger:{
        name: "cheeseburger",
        price: 29000,
        amout: 0,
        get Sum(){
            return this.price * this.amout
        },
    },
     dburger:{
        name: "dburger",
        price: 24000,
        amout: 0,
        get Sum(){
            return this.price * this.amout
        },
    },
}
const btns = document.querySelectorAll(".card__shop");
btns.forEach((btn) => {
    btn.addEventListener("click",function(){
    addCard(this)
    })
});
function addCard(btn) {
    const parent = btn.closest(".card"),
    cardid = parent.getAttribute("id");
    product[cardid].amount++
    basketInfo()
}
function basketInfo() {
    for (const key in product) {
         const pk = product[key],
         productCard = document.querySelector(`#${key}`),
         span = productCard.querySelector(".card__item");
         if (pk.amount) {
            span.classList.add('active')
            span.innerHTML = pk.amount
            shopItem.classList.add('active')
         }
         else{
            span.classList.remove("active")
         }
    }
}
function totalAmount() {
    let amount = 0 
    for (const key in product) {
       amount += product[key].amount
    }
}