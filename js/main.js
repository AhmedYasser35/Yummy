var nav =  document.querySelector('.side-nav')
let count = 0
var links = document.querySelectorAll('.links')
var linksActive = document.querySelectorAll("[class*='link-active']");
var loader = document.querySelector('.loader-layer')
var searchMeals = document.getElementById("search-content");
var searchInputs = document.querySelector('.search-inputs')
var details = document.querySelector('.details')
var category = document.querySelector(".category-meals");
var area = document.querySelector(".area-meals");
var ingredient = document.querySelector(".ingredients-meals");
var contact = document.querySelector('.contact')
var userName = document.getElementById('name')
var userEmail = document.getElementById("email");
var userAge = document.getElementById("age");
var userPhone = document.getElementById("phone");
var userPassword = document.getElementById("password");
var userRepassword = document.getElementById("repassword");
var button = document.getElementById("submitButton");
var validName = document.getElementById('valid-name')
var validEmail = document.getElementById("valid-email");
var validPhone = document.getElementById("valid-phone");
var validAge = document.getElementById("valid-age");
var validPassword = document.getElementById("valid-password");
var validRepassword = document.getElementById("valid-repassword");
var mealId
function openNav(){
    if(count%2===0){
        for (var i = 0; i < linksActive.length; i++) {
          linksActive[i].classList.add(`link-active${i}`);
        }
        nav.style.transform = "translateX(250px)";
        var icon = document.querySelector('.fa-bars')
        icon.classList.remove('fa-bars')
        icon.classList.add('fa-x')
        for(var i = 0 ; i<links.length ; i++){
            links[i].style.transform = "translateY(0)";
        }
    }
    else{
        return
    }
    
}
function closeNav(){
    
    if(count%2!==0){
    nav.style.transform = "translateX(0)";
        var icon = document.querySelector(".fa-x");
        icon.classList.remove("fa-x");
        icon.classList.add("fa-bars");
            for (var i = 0; i < links.length; i++) {
                links[i].style.transform = "translateY(300px)";
            }
            for(var i = 0 ; i<linksActive.length ; i++){
                linksActive[i].classList.remove(`link-active${i}`)
            }
    count++
    }
    else{
        count++;
        return
    }
}

async function loadMeals(name,id,type){
    loader.classList.remove('d-none')
    searchMeals.classList.add('d-none')
    if(name && name.value !== undefined){
        name= name.value || "a"
    }
    else{
        name = name || "a"
    }
    var response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/${type}.php?${id}=${name}
`
    );
    var data = await response.json()
    console.log(data)
        loader.classList.add("d-none");
        searchMeals.classList.remove("d-none");
    return data;
}
displayMeals(" ",'s','search')

async function displayMeals(name,id,type){
    var cartona = ' '
    var data = await loadMeals(name,id,type);
    for(var i = 0 ; i<data.meals.length ; i++){
        cartona += `
            
      <div class="col-md-3 mb-4 ">
        <div class="search-meal overflow-hidden position-relative" role='button' onclick='displayDetails(${data.meals[i].idMeal})' data-id='${data.meals[i].idMeal}'>
          <img src="${data.meals[i].strMealThumb}" class="w-100 border-0 rounded-3" alt="">
          <div class="search-meal-layer position-absolute bottom-0 h-100 w-100 bg-body-secondary d-flex align-items-center justify-content-start p-2 border-0 rounded-3 bg-opacity-75">
            <h2>${data.meals[i].strMeal}</h2>
          </div>
        </div>
      </div>
    
        `;
    }
    document.getElementById("search-content").innerHTML = cartona;
}
async function displayDetails(mealId){
var response = await fetch(
  `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}
`
);
var data = await response.json()
details.classList.remove('d-none')
console.log(data)
    var ingredients = ''
    var cartona = `
        <div class="row">
      <div class="col-md-4">
        <img src="${data.meals[0].strMealThumb}" class="w-100 border-0 rounded-3" alt="">
        <h2 class='text-white'>${data.meals[0].strMeal}</h2>
      </div>
      <div class="col-md-8">
        <h2 class='text-white'>Instructions</h2>
        <p class='text-white'>${data.meals[0].strInstructions}</p>
        <h3 class='text-white fw-bold'>Area : <span class='fw-medium'>${data.meals[0].strArea}</span></h3>
        <h3 class='text-white fw-bold'>Category : <span class='fw-medium'>${data.meals[0].strCategory}</span></h3>
        <h3 class='text-white'>Recipes : </h3>
        <ul class="list-unstyled d-flex g-3 flex-wrap" id="Ingredients"></ul>
        <h3 class='text-white mb-4'>Tags : </h3>
        <a href="${data.meals[0].strSource}" target='_blank'><button type="button" class="btn btn-success">Source</button></a>
        <a href="${data.meals[0].strYoutube}" target='_blank'><button type="button" class="btn btn-danger">Youtube</button></a>

      </div>
    </div>
    `;


    for(var i  = 1 ; i<=20 ; i++){
        var ingredient = data.meals[0][`strIngredient${i}`];
        var measure = data.meals[0][`strMeasure${i}`];

        if(ingredient && ingredient.trim() !== ""){
             ingredients += `<li class='alert alert-info m-2 p-1'>${measure ? measure : ""} ${ingredient}</li>`;
        }
    }
    searchMeals.classList.add('d-none')
    searchInputs.classList.add('d-none')
    document.querySelector('.details').innerHTML=cartona;
    document.getElementById("Ingredients").innerHTML=ingredients;
}

function openSearch(){
  searchInputs.classList.remove("d-none");
    contact.classList.add('d-none')
    searchInputs.classList.remove('d-none')
    searchMeals.classList.remove('d-none')
    details.classList.add('d-none')
    category.classList.add("d-none");
    area.classList.add('d-none')
    ingredient.classList.add('d-none')
    document.getElementById("search-content").innerHTML=''
    document.getElementById('input1').value=null
    document.getElementById("input2").value = null;
}

async function displayMealsByLetter(name,id,type) {
var data = await loadMeals(name, id,type);
  console.log(data);
  loader.classList.add("d-none");
  searchMeals.classList.remove("d-none");
    var cartona = " ";
    for (var i = 0; i < data.meals.length; i++) {
      cartona += `
            
      <div class="col-md-3 mb-4 ">
        <div class="search-meal overflow-hidden position-relative" role='button' onclick='displayDetails(${data.meals[i].idMeal})' data-id='${data.meals[i].idMeal}'>
          <img src="${data.meals[i].strMealThumb}" class="w-100 border-0 rounded-3" alt="">
          <div class="search-meal-layer position-absolute bottom-0 h-100 w-100 bg-body-secondary d-flex align-items-center justify-content-start p-2 border-0 rounded-3 bg-opacity-75">
            <h2>${data.meals[i].strMeal}</h2>
          </div>
        </div>
      </div>
    
        `;
    }
    document.getElementById("search-content").innerHTML = cartona;
  }

  function truncateText(text, maxLength) {
    if (!text) return "No description available";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  }
async function categoryMeals() {

  var response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  var data = await response.json();
  var cartona = "";

  for (var i = 0; i < data.categories.length; i++) {
    cartona += `
            <div class='col-md-3 mb-3'>
               <div class='category-meals' role='button' onclick='displayMealsByCategory("${data.categories[i].strCategory}", "c" , "filter")'>
                <div class="category-image position-relative overflow-hidden border-0 rounded-3">
                    <img src="${
                      data.categories[i].strCategoryThumb
                    }" class="w-100" alt="${data.categories[i].strCategory}">
                    <div class="category-meal-layer position-absolute bottom-0 w-100 h-100 bg-body-secondary d-flex flex-column align-items-center justify-content-start p-2 border-0 rounded-3 bg-opacity-75">
        <h3>${data.categories[i].strCategory}</h3>
        <p class='text-center'>${truncateText(data.categories[i].strCategoryDescription, 100)}</p>
        </div>
        </div>
               </div>
        </div> 
        `;
  } 
      ingredient.classList.add('d-none')
      area.classList.add('d-none')
      contact.classList.add('d-none')
      searchMeals.classList.add("d-none");
      searchInputs.classList.add("d-none");
  category.classList.remove('d-none')
  
  document.getElementById("category").innerHTML = cartona;

}
async function displayMealsByCategory(name, id ,type) {
  var data = await loadMeals(name, id ,type);
  console.log(name);
    console.log(id);
    console.log(data)
  contact.classList.add('d-none')
  loader.classList.add("d-none");
  searchMeals.classList.remove("d-none");
  category.classList.add("d-none");
  area.classList.add('d-none')
  ingredient.classList.add('d-none')
  details.classList.add('d-none')
  var cartona = " ";
  var j 
  if(data.meals.length>20){
    j=20
  }
  else{
    j=data.meals.length
  }
  for (var i = 0; i < j; i++) {
    cartona += `
            
      <div class="col-md-3 mb-4 ">
        <div class="search-meal overflow-hidden position-relative" role='button' onclick='displayDetails(${data.meals[i].idMeal})' data-id='${data.meals[i].idMeal}'>
          <img src="${data.meals[i].strMealThumb}" class="w-100 border-0 rounded-3" alt="">
          <div class="search-meal-layer position-absolute bottom-0 h-100 w-100 bg-body-secondary d-flex align-items-center justify-content-start p-2 border-0 rounded-3 bg-opacity-75">
            <h2>${data.meals[i].strMeal}</h2>
          </div>
        </div>
      </div>
    
        `;
  }
  document.getElementById("search-content").innerHTML = cartona;
  cartona=''
}

async function areaMeals() {
  var response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  var data = await response.json();
  var cartona = "";

  for (var i = 0; i < data.meals.length; i++) {
    cartona += `
                        <div class='col-md-3 mb-3'>
               <div class='area-meals d-flex justify-content-center align-items-center flex-column text-white pt-4' role='button' onclick='displayMealsByCategory("${data.meals[i].strArea}", "a" , "filter")'>
                <i class="fa-solid fa-house-laptop fa-4x"></i>
                <h2>${data.meals[i].strArea}</h2>
               </div>
        </div> 
        `;
  }
  ingredient.classList.add('d-none')
  contact.classList.add('d-none')
  searchMeals.classList.add("d-none");
  searchInputs.classList.add("d-none");
  area.classList.remove("d-none");
  details.classList.add('d-none')
  category.classList.add('d-none')
  document.getElementById("area").innerHTML = cartona;
}

async function ingredientsMeals() {
  var response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  var data = await response.json();
  var cartona = "";

  for (var i = 0; i < 20; i++) {
    cartona += `
                        <div class='col-md-3 mb-3'>
               <div class='ingredients-meals d-flex justify-content-center align-items-center flex-column text-white pt-4' role='button' onclick='displayMealsByCategory("${data.meals[i].strIngredient}", "i" , "filter")'>
                <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                <h3>${data.meals[i].strIngredient}</h3>
                <p class='text-center'>${truncateText(data.meals[i].strDescription,100)}</p>
               </div>
        </div> 
        `;
  }
  area.classList.add('d-none')
  contact.classList.add("d-none");
  searchMeals.classList.add("d-none");
  searchInputs.classList.add("d-none");
  ingredient.classList.remove("d-none");
  details.classList.add("d-none");
  category.classList.add("d-none");
  document.getElementById("ingredients").innerHTML = cartona;
}



function validate(element) {
  var regValue = element.value;
  var regId = element.id;


  var regexp = {
    name: /^[a-zA-Z ]+$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password:
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    age: /^(1[89]|[2-8][0-9]|90)$/,
    repassword: true,
  };


  if (regId === "repassword") {
    if (userPassword && userPassword.value === regValue && regValue !== "") {

      element.classList.remove("is-invalid");
      element.classList.add("is-valid");
      validRepassword.classList.add("d-none"); 
    } else {
      element.classList.remove("is-valid");
      element.classList.add("is-invalid");
      validRepassword.classList.remove("d-none"); 
    }
  }

  else if (regexp[regId] && regexp[regId] !== true) {
    if (regexp[regId].test(regValue)) {
      element.classList.remove("is-invalid");
      element.classList.add("is-valid");

      switch (regId) {
        case "name":
          validName.classList.add("d-none");
          break;
        case "email":
          validEmail.classList.add("d-none");
          break;
        case "phone":
          validPhone.classList.add("d-none");
          break;
        case "age":
          validAge.classList.add("d-none");
          break;
        case "password":
          validPassword.classList.add("d-none");
          break;
      }
    } else {
      element.classList.remove("is-valid");
      element.classList.add("is-invalid");

      switch (regId) {
        case "name":
          validName.classList.remove("d-none");
          break;
        case "email":
          validEmail.classList.remove("d-none");
          break;
        case "phone":
          validPhone.classList.remove("d-none");
          break;
        case "age":
          validAge.classList.remove("d-none");
          break;
        case "password":
          validPassword.classList.remove("d-none");
          break;
      }
    }
  }

  updateSubmitButton();
}

function updateSubmitButton() {

  const allValid =
    userName.classList.contains("is-valid") &&
    userEmail.classList.contains("is-valid") &&
    userPassword.classList.contains("is-valid") &&
    userRepassword.classList.contains("is-valid") &&
    userAge.classList.contains("is-valid") &&
    userPhone.classList.contains("is-valid");


  if (button) {
    if (allValid) {
      button.classList.remove("disabled");
      button.disabled = false;
    } else {
      button.classList.add("disabled");
      button.disabled = true;
    }
  } 
}

function openContact(){
    searchMeals.classList.add("d-none");
    searchInputs.classList.add("d-none");
    ingredient.classList.add("d-none");
    details.classList.add("d-none");
    category.classList.add("d-none");
    area.classList.add('d-none')
    closeNav()
    contact.classList.remove('d-none')
}