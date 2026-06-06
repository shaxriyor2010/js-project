

const input = document.getElementsByTagName("input")
const title = document.querySelectorAll("h2")
const btn  = document.querySelector("button")

btn.addEventListener("click", () => {

    title[0].textContent += input[0].value;
    title[1].textContent += input[1].value;
    title[2].textContent += input[2].value;
    console.log(input[0].value);
    console.log(input[1].value);
    console.log(input[2].value);
    input[0].value = ""
    input[1].value = ""
    input[2].value = ""
   


})












