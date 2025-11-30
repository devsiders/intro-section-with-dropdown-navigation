const hambugerIcon = document.querySelector(".hamburguer-icon");
const menuList = document.querySelector(".menu-list");
const closeIcon = document.querySelector(".close-icon");
const featuresMenu = document.querySelector(".features-menu");
const companyMenu = document.querySelector(".company-menu");
const submenuFeatures = document.querySelector("#features-submenu");
const submenuCompany = document.querySelector("#company-submenu");

hambugerIcon.addEventListener("click", () => {
    hambugerIcon.style.display = "none";
    menuList.style.display = "block";
});

closeIcon.addEventListener("click", () => {
    hambugerIcon.style.display = "block";
    menuList.style.display = "none";
});

featuresMenu.addEventListener("click", () => {
    if (submenuFeatures.style.display === "block") {
        document.querySelector('.arrow-down-one').style.transform = 'rotate(0deg)';
        submenuFeatures.style.display = "none";
    } else {
        document.querySelector('.arrow-down-one').style.transform = 'rotate(180deg)';
        submenuFeatures.style.display = "block";
    }
});

companyMenu.addEventListener("click", () => {
    if (submenuCompany.style.display === "block") {
        document.querySelector('.arrow-down-two').style.transform = 'rotate(0deg)';
        submenuCompany.style.display = "none";
    } else {
        document.querySelector('.arrow-down-two').style.transform = 'rotate(180deg)';
        submenuCompany.style.display = "block";
    }
});