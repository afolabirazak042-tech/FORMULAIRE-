
function verification(idiot){
    if(idiot.value===""){idiot.classList.add("error")
            
        }else{idiot.classList.remove("error")}
    }
function verifi(balise){
    let reg = new RegExp("^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.+[a-zA-Z0-9._-]+$")
    if(reg.test(balise.value)){balise.classList.remove("error")
            
        }else{balise.classList.add("error")}

    
}    
let form = document.querySelector("form")    
form.addEventListener("submit",(even)=>{
even.preventDefault()
let nom = document.getElementById("nom")
 verification(nom)
console.log(nom.value)

nom.addEventListener("change",()=>{
    verification(nom)

})
let mail = document.getElementById("mail")
verifi(mail)

console.log(mail.value)
mail.addEventListener("change",()=>{
    verifi(mail)

})

})








