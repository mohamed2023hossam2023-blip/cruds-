let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");


// moodes
let mood = "create";
let tmp;

// get total
function getTotal() {
  if (price.value !== '') {
    let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040"; // أخضر لما يكون في قيمة
  } else {
    total.innerHTML = '';
    total.style.background = "#a00d02"; // أحمر لما فاضي
  }
}
// create product

let dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro = [];
}

submit.onclick = function() {
    // إخفاء أي رسائل خطأ سابقة
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());

    let isValid = true;

    // التحقق من القيم المطلوبة
    if (title.value.trim() === "") {
        showError(title, "Please fill this field ");
        isValid = false;
    }
    if (price.value.trim() === "") {
        showError(price, "Please fill this field");
        isValid = false;
    }
    if (category.value.trim() === "") {
        showError(category, "Please fill this field");
        isValid = false;
    }

    if (!isValid) return;

    // لو المستخدم مدخلش count نعتبرها 1
    let countValue = count.value.trim() === "" ? 1 : +count.value;

    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: countValue,
        category: category.value.toLowerCase()
    };

    if (mood === "create") {
        if (newPro.count > 1) {
            for (let i = 0; i < newPro.count; i++) {
                dataPro.push(newPro);
            }
        } else {
            dataPro.push(newPro);
        }
    } else {
        dataPro[tmp] = newPro;
        mood = "create";
        count.style.display = "block";
    }

    localStorage.setItem("product", JSON.stringify(dataPro));
    clearData();
    showData();
};
// show error
function showError(input, message) {
    const msg = document.createElement("div");
    msg.className = "error-message";
    msg.textContent = message;
    msg.style.position = "absolute";
    msg.style.background = "#ff4d4d";
    msg.style.color = "#fff";
    msg.style.padding = "5px 10px";
    msg.style.borderRadius = "6px";
    msg.style.fontSize = "13px";
    msg.style.top = `${input.offsetTop - 35}px`;
    msg.style.left = `${input.offsetLeft}px`;
    msg.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
    msg.style.transition = "opacity 0.3s ease";
    msg.style.zIndex = "10";

    input.parentElement.appendChild(msg);

    setTimeout(() => {
        msg.style.opacity = "0";
        setTimeout(() => msg.remove(), 300);
    }, 1500);
}

// clear inputs

function clearData(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}
// read

function showData(){
    getTotal(); 
    let table = "";
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deletData(${i})" id="delete">delete</button></td>
        </tr>
        `
    }

    document.getElementById("tbody").innerHTML= table;
    let btnDelet = document.getElementById("deletAll");
    if (dataPro.length > 0) {
        btnDelet.innerHTML = `
        <button onclick="deletAll()">Delete All (${dataPro.length})</button>
        `
    }else{
        btnDelet.innerHTML = "";
    }
}
showData()
// delet 

function deletData(i) {
    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro)
    showData();
} 

function deletAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData(); 
}
// update

function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display ="none"; 
    category.value = dataPro[i].category;
    submit.innerHTML="update";
    mood = "update"
    tmp = i;
    scroll({
        top:0,
        behavior:"smooth"
    })
}
// search

let searchMood = "title";

function getSearchMood(id) {
    let search = document.getElementById("search")
    if (id == "searchTitle") {
        searchMood = "title"
        search.placeholder = "Search By Title"
    }else{
        searchMood = "category"
        search.placeholder = "Search By category"
    }
    search.focus();
    search.value = "";
    showData();

}

function searchData(value) {
    let table = "";
    if (searchMood == "title") {
        for (let i = 0; i < dataPro.length; i++) {
            if (dataPro[i].title.includes(value.toLowerCase())) {
            table += `
        <tr>
            <td>${i}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deletData(${i})" id="delete">delete</button></td>
        </tr>
           `;
        }
        }
    }else{
                for (let i = 0; i < dataPro.length; i++) {
            if (dataPro[i].category.includes(value.toLowerCase())) {
            table += `
        <tr>
            <td>${i}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deletData(${i})" id="delete">delete</button></td>
        </tr>
           `;
        }
        }
    }
    document.getElementById("tbody").innerHTML= table;
}
