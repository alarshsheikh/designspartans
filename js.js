const text = document.getElementById("change-text");

  const words = ["WEB DEVELOPMENT", "APP DEVELOPMENT", "DIGITAL MARKETING", "LOGO DESIGN", "BRANDING"];

  let i = 0;      
  let j = 0;    
  let del = false; 

  function typeEffect() {
    const word = words[i];  

    text.textContent = word.slice(0, j);

    if (!del && j < word.length) j++;
    else if (del && j > 0) j--;
    else if (j === word.length) {
      del = true;                     
      setTimeout(typeEffect, 2000);  
      return;                     
    }
    else if (j === 0) {
      del = false;                     
      i = (i + 1) % words.length; 
    }

    setTimeout(typeEffect, del ? 80 : 120);
  }

  document.addEventListener("DOMContentLoaded", typeEffect);