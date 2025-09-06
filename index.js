document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("main-header");

  if (window.location.pathname.includes("index.html")) {
    let scrollTimer;
    window.addEventListener("scroll", () => {
      navbar.style.backgroundColor = "white";
      navbar.style.transition = "background-color 0.3s ease";

      clearTimeout(scrollTimer);

      scrollTimer = setTimeout(() => {
        navbar.style.backgroundColor = "transparent";
      }, 700);
    });
  } else {
     navbar.style.backgroundColor = "white";
  }

  let active = document.querySelector(".active");
  let bar = document.querySelector(".bar");
  active.addEventListener("click", () => {
    if (bar.style.right === "0px") {
      bar.style.right = "-250px"; 
    } else {
      bar.style.right = "0px"; 
    }
  });

  let unbar = document.querySelector(".unbar");
  unbar.addEventListener("click", () => {
    if (bar.style.right === "-350px") {
      bar.style.right = "0px"; 
    } else {
      bar.style.right = "-350px"; 
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  let mainImg = document.querySelector(".main-img");
  let smallImgs = document.querySelectorAll(".small-img");

  let storedMain = localStorage.getItem("mainImg");
  let storedSmall = JSON.parse(localStorage.getItem("smallImgs"));

  if (mainImg && smallImgs.length && storedMain && storedSmall) {

    mainImg.src = storedMain;


    smallImgs.forEach((img, i) => {
      if (storedSmall[i]) img.src = storedSmall[i];
    });
  }
  if (mainImg && smallImgs.length) {
    smallImgs.forEach((img) => {
      img.addEventListener("click", () => {
        let temp = mainImg.src;
        mainImg.src = img.src;
        img.src = temp;
      });
    });
  }
});

function openProduct(mainImg, smallImgs) {
  localStorage.setItem("mainImg", mainImg);
  localStorage.setItem("smallImgs", JSON.stringify(smallImgs));
  window.location.href = "singlep.html";
}