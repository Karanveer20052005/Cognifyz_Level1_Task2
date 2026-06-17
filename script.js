function changeColor(){

    const btn = document.getElementById("colorBtn");

    if(btn.style.backgroundColor === "red"){
        btn.style.backgroundColor = "green";
    }
    else{
        btn.style.backgroundColor = "red";
    }
}

function showGreeting(){

    const hour = new Date().getHours();

    if(hour < 12){
        alert("Good Morning!");
    }
    else if(hour < 18){
        alert("Good Afternoon!");
    }
    else{
        alert("Good Evening!");
    }
}

function addNumbers(){

    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const sum = num1 + num2;

    document.getElementById("result").innerText =
        "Result: " + sum;
}