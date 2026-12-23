// https://latest.currency-api.pages.dev/v1/currencies/inr.json
let contname3 = "INR"
let contname4 = "USD"
let cnt4 = contname4.toLocaleLowerCase()
async function func() {
    let a = await fetch(`https://latest.currency-api.pages.dev/v1/currencies/${contname3.toLowerCase()}.json`)
    let b = await a.json();

    console.log(b["inr"][cnt4]);

}
func()