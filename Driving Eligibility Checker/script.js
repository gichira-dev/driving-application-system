function checkAge(){

let name = document.getElementById("nameInput").value;
let age = document.getElementById("ageInput").value;
let result = document.getElementById("result");

if(name === "" || age === ""){
    result.innerText = "Please enter your name and age.";
    result.className = "red";
    return;
}

if(age >= 18){
    result.innerText = name + ", you can drive. Congrats!";
    result.className = "green";
}

else if(age == 17){
    result.innerText = name + ", almost there!";
    result.className = "orange";
}

else{
    result.innerText = name + ", you cannot drive.";
    result.className = "red";
}

}

function resetForm(){

document.getElementById("nameInput").value = "";
document.getElementById("ageInput").value = "";
document.getElementById("result").innerText = "";

}
