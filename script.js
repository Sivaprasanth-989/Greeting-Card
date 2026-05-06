let greeting = '{"greetText":"Wishing that the new year will bring joy, love, peace, and happiness to you.","from":"Rahul","to":"Varakumar"}';

// need to parse greeting
let parsedGreeting = JSON.parse(greeting);
console.log(parsedGreeting);

let greetFrom = document.getElementById("greetFrom")
let greetTo = document.getElementById("greetTo");

greetFrom.textContent = "From :" + parsedGreeting.from;
greetTo.textContent = "To :" + parsedGreeting.to;
console.log(greetFrom);

// greetText
let greetText = document.getElementById("greet-text");
greetText.textContent = parsedGreeting.greetText;