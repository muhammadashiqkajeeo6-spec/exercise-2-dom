
// Get the HTML elements
const profileCard = document.getElementById("profileCard");

const profileName = document.getElementById("profileName");

const profileRole = document.getElementById("profileRole");

const profileImage = document.getElementById("profileImage");

const updateNameBtn = document.getElementById("updateNameBtn");

const updateRoleBtn = document.getElementById("updateRoleBtn");

const toggleStatusBtn = document.getElementById("toggleStatusBtn");

const changeImageBtn = document.getElementById("changeImageBtn");


// Task 1: Update Name

updateNameBtn.addEventListener("click", function() {

    const newName = prompt("Enter your new name:");

    if (newName !== null && newName.trim() !== "") {

        profileName.textContent = newName;

    }

});


// Task 1: Update Role

updateRoleBtn.addEventListener("click", function() {

    const newRole = prompt("Enter your new role:");

    if (newRole !== null && newRole.trim() !== "") {

        profileRole.textContent = newRole;

    }

});


// Task 2: Toggle Active Status

toggleStatusBtn.addEventListener("click", function() {

    profileCard.classList.toggle("active-status");

});


// Task 3: Change Profile Image (Bonus)

changeImageBtn.addEventListener("click", function() {

    const newImage = prompt("Enter your new image URL:");

    if (newImage !== null && newImage.trim() !== "") {

        profileImage.src = newImage;

    }

});
