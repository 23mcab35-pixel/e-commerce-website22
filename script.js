// CATEGORY FILTER
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

if(category){
let items = document.querySelectorAll(".product");

items.forEach(item=>{
item.style.display = item.classList.contains(category) ? "block" : "none";
});
}

// SEARCH
function searchProduct(){
let input = document.getElementById("search").value.toLowerCase();
let items = document.querySelectorAll(".product");

items.forEach(item=>{
let text = item.innerText.toLowerCase();
item.style.display = text.includes(input) ? "block" : "none";
});
}