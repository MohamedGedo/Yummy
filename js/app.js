const open_icon = document.querySelector(".open_icon");
const close_icon = document.querySelector(".close_icon");
const sideNavMenu = document.querySelector(".side_nav_menu");
const navTabs = document.querySelector(".nav_tabs");
const nav_icon_links = document.querySelectorAll(".nav_tabs .links ul li");
const mealsRow = document.getElementById("mealsRow");
const searchInputs = document.querySelector("#searchInputs");
const loadingScreen = document.getElementById("loadingScreen");

sideNavMenu.style.transform = `translateX(-${
  navTabs.getBoundingClientRect().width
}px)`;
let widthMenu = navTabs.getBoundingClientRect().width;
open_icon.addEventListener("click", function () {
  sideNavMenu.animate(
    [
      { transform: `translateX(-${widthMenu}px)` },
      { transform: `translateX(0)` },
    ],
    {
      duration: 900,
      fill: "forwards",
      easing: "ease",
    }
  );

  nav_icon_links.forEach((link, index) =>
    link.animate(
      [{ transform: `translateY(100px)` }, { transform: `translateY(0px)` }],
      { duration: 1000, fill: "forwards", easing: "ease", delay: index * 100 }
    )
  );

  open_icon.classList.remove("d-block");
  open_icon.classList.add("d-none");
  close_icon.classList.remove("d-none");
  close_icon.classList.add("d-block");
});
close_icon.addEventListener("click", function () {
  sideNavMenu.animate(
    [
      { transform: `translateX(0)` },
      { transform: `translateX(-${widthMenu}px)` },
    ],
    {
      duration: 900,
      fill: "forwards",
      easing: "ease",
    }
  );

  nav_icon_links.forEach((link, index) =>
    link.animate(
      [{ transform: `translateY(0px)` }, { transform: `translateY(100px)` }],
      { duration: 1500, fill: "forwards", easing: "ease", delay: index * 100 }
    )
  );

  open_icon.classList.remove("d-none");
  open_icon.classList.add("d-block");
  close_icon.classList.remove("d-block");
  close_icon.classList.add("d-none");
});

async function searchByName(mealName) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayMeals(response.meals);
  response.meals ? displayMeals(response.meals) : displayMeals([]);
}
searchByName("");

async function searchByFirstLetter(letter) {
  letter == "" ? (letter = "a") : (letter = letter);
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  response = await response.json();
  response.meals ? displayMeals(response.meals) : displayMeals([]);
}
function displayMeals(meals) {
  let cartona = ``;
  for (let i = 0; i < meals.length; i++) {
    cartona += `
    <div class="col-md-3">
          <div onclick="getMealDetails('${meals[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
            <img src="${meals[i].strMealThumb}" alt="meal" class="w-100" />
            <div
              class="meal_info text-black p-2 position-absolute d-flex align-items-center"
            >
              <h3>${meals[i].strMeal}</h3>
            </div>
          </div>
        </div>
`;
  }
  mealsRow.innerHTML = cartona;
}

// categorey
async function getCategories() {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayCategories(response.categories);
}
function displayCategories(meals) {
  let cartona = ``;
  for (let i = 0; i < meals.length; i++) {
    cartona += `
    <div class="col-md-3">
          <div class="meal position-relative overflow-hidden rounded-2 cursor-pointer" onclick="getCategoriesMeals('${
            meals[i].strCategory
          }')">
            <img src="${meals[i].strCategoryThumb}" alt="meal" class="w-100" />
            <div
              class="meal_info text-black p-2 position-absolute text-center"
            >
              <h3>${meals[i].strCategory}</h3>
              <p>${meals[i].strCategoryDescription
                .split(" ")
                .slice(0, 20)
                .join(" ")}</p>
            </div>
          </div>
        </div>
`;
  }
  mealsRow.innerHTML = cartona;
}
async function getCategoriesMeals(categorey) {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categorey}`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayMeals(response.meals);
}

// Area
async function getArea() {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayArea(response.meals);
}
function displayArea(meals) {
  let cartona = ``;
  for (let i = 0; i < meals.length; i++) {
    cartona += `
        <div class="col-md-3">
              <div class="rounded-2 text-center cursor-pointer" onclick="getAreaMeals('${meals[i].strArea}')">
                <i class="fa-solid fa-house-laptop fa-4x"></i>
                  <h3>${meals[i].strArea}</h3>
                </div>
            </div>
    `;
  }
  mealsRow.innerHTML = cartona;
}
async function getAreaMeals(area) {
  loadingScreen.classList.remove("d-none");
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayMeals(response.meals);
}

// Ingredients
async function getIntegredients() {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayIntegredients(response.meals.slice(0, 20));
}
function displayIntegredients(meals) {
  let cartona = ``;
  for (let i = 0; i < meals.length; i++) {
    cartona += `
        <div class="col-md-3">
              <div class="rounded-2 text-center cursor-pointer" onclick="getIngredientsMeals('${
                meals[i].strIngredient
              }')">
                <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                  <h3>${meals[i].strIngredient}</h3>
                    <p>${meals[i].strDescription
                      .split(" ")
                      .slice(0, 20)
                      .join(" ")}</p>
                </div>
            </div>
    `;
  }
  mealsRow.innerHTML = cartona;
}
async function getIngredientsMeals(ingredient) {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayMeals(response.meals);
}
// MealDetails
async function getMealDetails(mealID) {
  loadingScreen.classList.remove("d-none");
  searchInputs.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`
  ).finally(() => {
    loadingScreen.classList.add("d-none");
  });
  response = await response.json();
  displayMealDetails(response.meals[0]);
}
function displayMealDetails(meal) {
  let recipesList = ``;
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      recipesList += `<li class="alert alert-info fit_content p-1">
          ${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}
            </li>`;
    }
  }
  let tags = meal.strTags?.split(",");
  if (!tags) tags = [];
  let tagsList = ``;
  for (let i = 0; i < tags.length; i++) {
    tagsList += `<li class="alert alert-danger fit_content p-1">${tags[i]}</li>`;
  }
  let cartona = `
<div class="col-md-4">
          <img src="${meal.strMealThumb}" alt="food" class="w-100 rounded-3" />
          <h2>${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
          <h2>Instructions</h2>
          <p>
            ${meal.strInstructions}
          </p>
          <h3><span class="fw-bold">Area :</span> ${meal.strArea}</h3>
          <h3><span class="fw-bold">Category :</span> ${meal.strCategory}</h3>
          <h3>Recipes :</h3>
          <ul class="list-unstyled d-flex gap-2 flex-wrap mt-2">
            ${recipesList}
          </ul>
          <h3 class="mb-2">Tags :</h3>
          <ul class="list-unstyled d-flex gap-2 flex-wrap mt-2">
            ${tagsList}
          </ul>
          <button class="btn btn-success"><a href="${meal.strSource}" target="_blank" class="text-decoration-none text-white">Source</a></button>
          <button class="btn btn-danger"><a href="${meal.strYoutube}" target="_blank" class="text-decoration-none text-white">Youtube</a></button>
        </div>
`;
  mealsRow.innerHTML = cartona;
}
// SearchHtml
function showSearchInputs() {
  searchInputs.innerHTML = `<div class="row py-4">
    <div class="col-md-6">
      <input type="text" placeholder="Search By Name" class="form-control bg-transparent text-white" onkeyup="searchByName(this.value)">
    </div>
    <div class="col-md-6">
      <input type="text" placeholder="Search By First Letter" maxlength="1" class="form-control bg-transparent text-white" onkeyup="searchByFirstLetter(this.value)">
    </div>
  </div>`;
  mealsRow.innerHTML = "";
}
function showContact() {
  searchInputs.innerHTML = ``;
  mealsRow.innerHTML = `
<main class="contact min-vh-100 d-flex justify-content-center align-items-center">
      <div class="container w-75 text-center ">
        <div class="row g-4">
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="text"
              placeholder="Enter Your Name"
              class="form-control"
              id="inputName"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="nameAlert">
              Name must contain only letters and spaces
            </div>
          </div>
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="email"
              placeholder="Enter Your Email"
              class="form-control"
              id="inputEmail"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="emailAlert">
              Email must be a valid email address
            </div>
          </div>
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="text"
              placeholder="Enter Your Phone"
              class="form-control"
              id="inputPhone"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="phoneAlert">
              Phone must be a valid phone number
            </div>
          </div>
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="number"
              placeholder="Enter Your Age"
              class="form-control"
              id="inputAge"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="ageAlert">
              Age must be between 10 and 80
            </div>
          </div>
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="password"
              placeholder="Enter Your Password"
              class="form-control"
              id="inputPass"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="passAlert">
              Password must be at least 6 characters, including letters and
              numbers
            </div>
          </div>
          <div class="col-md-6">
            <input
            onkeyup="validations()"
              type="password"
              placeholder="RePassword"
              class="form-control"
              id="inputRePass"
            />
            <div class="alert alert-danger d-none mt-2 w-100" id="rePassAlert">
              RePassword must match the Password
            </div>
          </div>
        </div>
        <button id="submitBtn" class="btn btn-outline-danger px-2 mt-3" disabled>Submit</button>
      </div>
    </main>  `;
  document.querySelector("#inputName").addEventListener("focus", () => {
    inputNameActive = true;
  });
  document.querySelector("#inputEmail").addEventListener("focus", () => {
    inputEmailActive = true;
  });
  document.querySelector("#inputPhone").addEventListener("focus", () => {
    inputPhoneActive = true;
  });
  document.querySelector("#inputAge").addEventListener("focus", () => {
    inputAgeActive = true;
  });
  document.querySelector("#inputPass").addEventListener("focus", () => {
    inputPassActive = true;
  });
  document.querySelector("#inputRePass").addEventListener("focus", () => {
    inputRePassActive = true;
  });
}
// regex
let inputNameActive = false;
let inputEmailActive = false;
let inputPhoneActive = false;
let inputAgeActive = false;
let inputPassActive = false;
let inputRePassActive = false;

function validations() {
  if (inputNameActive) {
    if (nameValidation()) {
      document
        .querySelector("#nameAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#nameAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (inputEmailActive) {
    if (emailValidation()) {
      document
        .querySelector("#emailAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#emailAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (inputPhoneActive) {
    if (phoneValidation()) {
      document
        .querySelector("#phoneAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#phoneAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (inputAgeActive) {
    if (ageValidation()) {
      document
        .querySelector("#ageAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#ageAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (inputPassActive) {
    if (passValidation()) {
      document
        .querySelector("#passAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#passAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (inputRePassActive) {
    if (repassValidation()) {
      document
        .querySelector("#rePassAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .querySelector("#rePassAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (
    nameValidation() &&
    emailValidation() &&
    phoneValidation() &&
    ageValidation() &&
    passValidation() &&
    repassValidation()
  ) {
    document.querySelector("#submitBtn").removeAttribute("disabled");
  } else {
    document.querySelector("#submitBtn").setAttribute("disabled", true);
  }
}
function nameValidation() {
  let regex = /^[a-zA-Z ]+$/;
  return regex.test(document.querySelector("#inputName").value);
}
function emailValidation() {
  let regex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return regex.test(document.querySelector("#inputEmail").value);
}
function phoneValidation() {
  let regex = /^[0-9]{10,15}$/;
  return regex.test(document.querySelector("#inputPhone").value);
}
function ageValidation() {
  let regex = /^(1[89]|[2-9][0-9])$/;
  return regex.test(document.querySelector("#inputAge").value);
}
function passValidation() {
  let regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  return regex.test(document.querySelector("#inputPass").value);
}
function repassValidation() {
  return (
    document.querySelector("#inputPass").value ===
    document.querySelector("#inputRePass").value
  );
}
