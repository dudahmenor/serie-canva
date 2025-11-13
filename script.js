// Script simples para interatividade
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");
  
    links.forEach(link => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const sectionId = link.getAttribute("href");
        document.querySelector(sectionId).scrollIntoView({
          behavior: "smooth"
        });
      });
    });
  
    console.log("Fan Page The Witcher carregada com sucesso!");
  });
  