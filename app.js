let passwordInput = document.querySelector(".passwordInput");
let rangeElement = document.querySelector(".rangeElement");
let rangeOutput = document.querySelector(".rangeOutput");
let strengthStatus = document.querySelector(".strengthStatus");
let strengthProcess = document.querySelector(".strengthProcess");
let checkbox = document.querySelectorAll(".checkbox");
let button = document.querySelector("button");

rangeLen = (4.165 * rangeOutput.textContent).toFixed(0);
rangeElement.value = rangeLen;

button.addEventListener("click", () => {
    elements();
});
rangeElement.addEventListener("change", () => {
    if(rangeElement.value > 24.99){
        rangeOutput.textContent = (rangeElement.value / 4.165).toFixed(0);
       elements();
    }else {
        rangeElement.value = 24.99;
        rangeOutput.textContent = 6;
       elements();
    }
});

checkbox.forEach((box) => {
    box.addEventListener("change", () => {
        if(box.checked == true){
           let state = true;
            elements();
        }else{
            let state = false;
            elements();
        }
    });
});

const allChars = [  'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
                    'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
                    '0','1','2','3','4','5','6','7','8','9',
                    '!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}',';',':','"',"'",'\\','|',',','<','.','>','/','?','`','~',
];

  let specialChars = {
    uppercase : ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'],
    lowercase : ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'],
    numbers : ['0','1','2','3','4','5','6','7','8','9'],
    symbols : ['!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}',';',':','"',"'",'\\','|','<','.','>','/','?','`','~'],
  }

  
let combine;
let passwordCollector = [];
let checkedElements = [];

function elements() {
    checkedElements = [];
    checkbox.forEach((box) => {
    
    if(box.checked === true){
        checkedElements.push(box.name);
    }
});
    generatePass(checkedElements);
}

elements();

function generatePass(el) {
    passwordInput.classList.remove("empty");
    if(el.length === 4){
         passwordCollector = [];
        for(let i = 0; i < rangeOutput.textContent; i++){
            let random = Math.floor(Math.random() * allChars.length);
            passwordCollector.push(allChars[random])
        }
        let password = passwordCollector.join("");
        passwordInput.value = password;
        statusCheck(passwordCollector, el);
    }else {
        combine = "";
        el.forEach((l) => {
            combine += specialChars[l];
        });
        let superChars = combine.split(",");
        if(superChars.length <= 1){
            passwordInput.classList.add("empty");
            passwordInput.value = "Choose at least one option";
            statusCheck(passwordCollector, el);
            
        }else {
            passwordCollector = [];
            for(let i = 0; i < rangeOutput.textContent; i++){
                let random = Math.floor(Math.random() * superChars.length);
                passwordCollector.push(superChars[random])
            }
            let password = passwordCollector.join("");
            passwordInput.value = password;
            statusCheck(passwordCollector, el);
        }
        
    }

    }

    function statusCheck(password, complexity) {
        if(complexity.length == 0){
            strengthStatus.textContent = `Choose Option`;
            strengthStatus.classList.add("empty");
            strengthProcess.style.width = `0%`;
        }else{
        strengthStatus.classList.remove("empty");
        console.log(password.length);
        console.log(complexity.length);
        if(complexity.length < 2 && password.length < 10){
            console.log("Very Weak");
            strengthStatus.textContent = `Very Weak`;
            strengthProcess.style.width = `20%`;
            strengthProcess.style.backgroundColor = `red`;
            
        }else if((complexity.length <= 4) && (password.length >= 6 && password.length <= 11)){
            console.log("Weak");
            strengthStatus.textContent = `Weak`;
            strengthProcess.style.width = `40%`;
            strengthProcess.style.backgroundColor = `orange`;
        }else if((complexity.length < 3) && (password.length >= 12 && password.length <= 17)){
            console.log("Weak");
            strengthStatus.textContent = `Weak`;
            strengthProcess.style.width = `40%`;
            strengthProcess.style.backgroundColor = `orange`;
        }else if((complexity.length == 3) && (password.length >= 12 && password.length <= 17)){
            console.log("Normal");
            strengthStatus.textContent = `Normal`;
            strengthProcess.style.width = `60%`;
            strengthProcess.style.backgroundColor = `lightblue`;
        }else if((complexity.length == 4) && (password.length >= 12 && password.length <= 17)){
            console.log("Strong");
            strengthStatus.textContent = `Normal`;
            strengthProcess.style.width = `60%`;
            strengthProcess.style.backgroundColor = `lightblue`;
        }else if((complexity.length < 3) && (password.length >= 18 && password.length <= 20)){
            console.log("Normal");
            strengthStatus.textContent = `Normal`;
            strengthProcess.style.width = `60%`;
            strengthProcess.style.backgroundColor = `lightblue`;
        }else if((complexity.length >= 2 && complexity.length <= 4) && (password.length >= 18 && password.length <= 20)){
            console.log("Strong");
            strengthStatus.textContent = `Strong`;
            strengthProcess.style.width = `80%`;
            strengthProcess.style.backgroundColor = `lightgreen`;
        }else if((complexity.length < 2) && (password.length > 20)){
            console.log("Weak");
            strengthStatus.textContent = `Weak`;
            strengthProcess.style.width = `40%`;
            strengthProcess.style.backgroundColor = `orange`;
        }else if((complexity.length < 3) && (password.length > 20)){
            console.log("Normal");
            strengthStatus.textContent = `Normal`;
            strengthProcess.style.width = `60%`;
            strengthProcess.style.backgroundColor = `lightblue`;
        }else if((complexity.length < 4) && (password.length > 20)){
            console.log("Strong");
            strengthStatus.textContent = `Strong`;
            strengthProcess.style.width = `80%`;
            strengthProcess.style.backgroundColor = `lightgreen`;
        }else {
            console.log("Very Strong");
            strengthStatus.textContent = `Very Strong`;
            strengthProcess.style.width = `100%`;
            strengthProcess.style.backgroundColor = `green`;
        }
        
    }
}