console.log("Bootstrap 5 Loaded Successfully");

document.addEventListener("DOMContentLoaded", () => {

    const registerBtn =
        document.querySelector(".btn-success");

    registerBtn.addEventListener("click", (e) => {

        e.preventDefault();

        alert("Registration Submitted!");

    });

});