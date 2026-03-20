//Завд 1: big.js завантажиться першим адже знаходиться на рядок вище
//Завд 2: 1) x буде = 5, бо a *= 2 -> а буде дорівнювати собі посноженому на число в правій стороні (2 в нашому випадку) і так як а=2 то 2*2=4 і до нього додаємо 1 (дія за дужками) і виходить 5
//Завд 2: 2) з'явиться, бо при цій перевірці типи даних не переводяться а string буде дорівнювати true
//let admin, name = "Василь"
//admin = name;
//console.log(admin);
//
let countries = []
async function getInfo()
{
    try{
        const response = await fetch("https://api.census.gov/data/2020/acs/acs5/profile?get=NAME&for=county:*")
        const data = await response.json();
        const first = data[0];
        countries = data.slice(1).map(item => ({
            name: item[0],
            state: item[1],
            country: item[2],
        }));
        console.log("Data is ready ", countries);
    }
    catch(err){
        console.error("Error! ", err);
    }
}
getInfo();

function getCountryCode(country)
{
    const res =countries.find(c=>c.name === country);
    if(!res) return "Not found"
    return res.state + " " + res.country;
}

function makeASearch() {
    const input = document.getElementById("countyInput").value;
    const result = getCountryCode(input);
    document.getElementById("result").textContent = result;
    console.log(result);
}

document.getElementById("formTask4").addEventListener("submit", function(event) {
    const firstName = document.getElementById("first_name").value.trim();
    const lastName = document.getElementById("last_name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (firstName === "" || lastName === "" || email === "") {
        event.preventDefault();
        alert("Fill all the fields");
        return;
    }
    alert(`Name: ${firstName}\nSurname: ${lastName}\nEmail: ${email}`);
});

let position = 0;
function moveRight() {
    if(position < window.innerWidth) {}
    position += 100;
    document.getElementById("elid").style.left = position + "px";
}

function moveLeft() {
    if(position >= 100) {
        position -= 100;
        document.getElementById("elid").style.left = position + "px";
    }
}