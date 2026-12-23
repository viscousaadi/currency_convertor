const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
let select1 = document.querySelector("#select1");
let select2 = document.querySelector("#select2");
for (code in countryList) {
    // console.log(code);
    let option1 = document.createElement("option");
    option1.innerHTML = `<option value="${code}">${code}</option>`;
    select1.append(option1);


    let option2 = document.createElement("option");
    option2.innerHTML = `<option value="${code}">${code}</option>`;
    select2.append(option2);

}
let from = document.querySelector(".from");
let to = document.querySelector(".to");
select1.addEventListener("change", (evt) => {
    changeFlag1(evt.target);
    
})
select2.addEventListener("change", (evt) => {
    changeFlag2(evt.target);
})
let contname1 = "IN";
let contname2 = "US";

 function changeFlag1(element) {
    let contname = countryList[element.value];
    // console.log(contname)
    let img = document.querySelector("#fromimg");
    img.innerHTML = `<img src="https://flagsapi.com/${contname}/flat/64.png" />`;
    contname1 = contname;
    


}

function changeFlag2(element) {
    let contname = countryList[element.value];
    let img = document.querySelector("#toimg");
    img.innerHTML = `<img src="https://flagsapi.com/${contname}/flat/64.png" />`;
    contname2 = contname;
}
let btn = document.querySelector("#btn");
let input = document.querySelector("#data_input");
let msg = document.querySelector(".msg");
btn.addEventListener("click",(evt)=>{
    // msg.innerHTML = ``
    console.log(evt);
    evt.preventDefault();
    rateFind();
})

function pairFinder(val){
    for(i in countryList){
        if(countryList[i] === val){
            return i;
        };
    }
}
// pairFinder(1)

// console.log(a);
// console.log(contname1);
async function rateFind(){
    
    // console.log(pairFinder(contname1));
    let cnt1 = pairFinder(contname1);
    let cnt2 = pairFinder(contname2);
    let cnt1lo = cnt1.toLowerCase();
    let cnt2lo = cnt2.toLowerCase();
    // console.log(contname2);
    // console.log(g)
    let fromval = await fetch(`https://latest.currency-api.pages.dev/v1/currencies/${cnt1.toLowerCase()}.json`)
    let fromvaljson = await fromval.json();
    rate = fromvaljson[cnt1lo][cnt2lo]
    
    // let a = await fetch(`https://api.frankfurter.dev/v2/providers/ecb/rate/${cnt1.toLowerCase()}/${cnt2.toLowerCase()}`);
    // b = await a.json();
    // rate = b.rate;
    console.log(rate)
    
    
    output = rate * input.value;
    let realoutput = Math.round((output + Number.EPSILON)*100)/100;
    msg.innerHTML = `${input.value} ${cnt1} = ${realoutput} ${cnt2}`
}

