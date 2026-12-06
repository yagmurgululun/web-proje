
const btnUser = document.getElementById("btnUser");


const btnStaff = document.getElementById("btnStaff");

const roleInput = document.getElementById("roleInput");

const loginForm = document.getElementById("loginForm");



btnUser.addEventListener("click", () => 
    {

    btnUser.classList.add("active");
    btnStaff.classList.remove("active");

    roleInput.value = "User";
});


btnStaff.addEventListener("click", () => {

    btnStaff.classList.add("active");

    btnUser.classList.remove("active");


    roleInput.value = "Staff";
});


loginForm.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const selectedRole = roleInput.value;

    if (selectedRole === "Staff") {

        
      
        window.location.href = "staff-dashboard.html";
    } else {
        

        window.location.href = "user-dashboard.html";
    }
});