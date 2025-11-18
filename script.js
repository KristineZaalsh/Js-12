function registerUser() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let res = document.getElementById("res");

    let usernameRegex = /^[A-Za-z][A-Za-z0-9]*[0-9]$/gm
    let emailRegex = /^[A-z][A-z0-9_.+-]+@[A-z0-9.-]+\.[A-z]{2,5}$/gm
    let passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@!#$%?&*])[A-Za-z\d@!#$%?&*]{8,}$/gm
    let newPassRegex = /^[A-Z](?=.*[A-z])(?=.*\d)(?=.*[@!#$%?&*])[A-z\d]{8,}[A-z@!#$%?&*]{1,}$/gm

    console.log(username.length)

    if (!usernameRegex.test(username) && username.length > 0) {
        res.innerHTML = 
        `
        <p style="color: red; font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;"> Username is incorrect! </p>
        `
    } else if (!emailRegex.test(email) && email.length > 0) {
        res.innerHTML = 
        `
        <p style="color: red; font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;"> Email is incorrect! </p>
        `
    } else if (!passwordRegex.test(password) && password.length > 0) {
        res.innerHTML = 
        `
        <p style="color: red; font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;"> Password is incorrect! </p>
        `
    } else {
        res.innerHTML = ''
    }
}
//1. მისამართის regex, დაამატეთ input ველი, რომელიც მოახდენს მის ვალიდაციას, პირობა ესეთია: მისამართი შედგება ასობგერებისგან, შესაბამისად მხოლოდ ასობგერებია დასაშვები.
let adressRegex=/^[A-Za-zა-ჰ]+$/;
let adress=document.getElementById("adress").value;
if (!addressRegex.test(address) && address.length > 0) {
    res.innerHTML = `<p style="color:red;">Address is incorrect!</p>`;
}
//2. შექმენით regexp რომელიც მოახდენს შეყვანილი ტელეფონის ნომრის ვალიდაციას გაითვალისწინეთ შეყვანილი რიცხვის ზომები და ქვეყნის კოდი (+ სიმბოლო).
let phoneRegex = /^\+\d{2,3}\d{6,9}$/;
let phone = document.getElementById("phone").value;

if (!phoneRegex.test(phone) && phone.length > 0) {
    res.innerHTML = `<p style="color:red;">Phone number is incorrect!</p>`;
}

//3. საფოსტო კოდის ვალიდატორი regexp-ი. დაიმახსოვრეთ, რომ იგი 4 რიცხვისგან უნდა შედგებოდეს.
let postalRegex = /^\d{4}$/;
let postal = document.getElementById("postal").value;

if (!postalRegex.test(postal) && postal.length > 0) {
    res.innerHTML = `<p style="color:red;">Postal code is incorrect!</p>`;
}
