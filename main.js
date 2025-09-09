

const ism = prompt("Ismingizni kiriting")

const harf = prompt("Bironta harf kiriting")


if(ism.toLowerCase().includes(harf.toLowerCase())){
    alert(`${ism} ismining ichida ${harf} harfi mavjud`)    
}else{
    alert(`${ism} ismining ichida ${harf} harfi mavjud emas`)    

}

