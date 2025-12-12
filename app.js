// DOM example
document.getElementById("domBtn").addEventListener("click", () => {
    const p = document.getElementById("text");
    p.innerText = "Text changed using the DOM!";
});

// BOM example
document.getElementById("bomBtn").addEventListener("click", () => {
    alert("The current URL is: " + window.location.href);
    console.log("screen.width:", screen.width);
    console.log("navigator.userAgent:", navigator.userAgent);
});

