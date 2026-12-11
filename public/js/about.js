/* 
This js file is ONLY FOR EXACT PAGES.
SHARED JS is for HEADER, NAV BAR, FOOTER, ETC. 
*/

document.addEventListener("DOMContentLoaded", () => {
 //remember to select your json, its in content
  const loadContent = async () => {
    const response = await fetch("content/en/about.json");
    
    // Change file name in this error message
    if (!response.ok) {
      throw new Error(`Could not load about.json (${response.status})`);
    }

    const content = await response.json();

    

    document.title = content.title;

    //About groupinfo
    document.querySelector("#haboutus").textContent = content.aboutgroup.haboutus
    document.querySelector("#intro").textContent = content.aboutgroup.intro
    
    const logo = document.querySelector("#M8logo");
    logo.src = content.aboutgroup.M8logo.src;
    logo.alt = content.aboutgroup.M8logo.alt;

    //Employee Info Boxes
    
    const employeesBox = document.querySelector("#employees");

    //It creates the text and content for the employee box code
    
    content.employees.forEach((employee, i) =>  {
      const box = document.createElement("section")

      const card = document.createElement("div");
        card.className = "card"
        
      const photo = document.createElement("img");
        photo.className = "card-avatar";
            photo.src = employee.photo.src;
            photo.alt = employee.photo.alt;

      const roleBox = document.createElement("div");
      roleBox.className = "container";

      const role = document.createElement("h3");
      role.textContent = employee.role;

      const bio = document.createElement("p");
      bio.textContent = employee.info;

      const info = document.createElement("div");
      info.className = "employee-info"

      const name = document.createElement("h2")
      name.textContent = employee.name

      info.append(name, bio);
      roleBox.append(role);
      card.append(photo, roleBox)


      //This code divides int od and even, and the creates the employee card base on that (either from left or right)

      if (i % 2 === 0) {
        box.className = "employee-box";
        box.append(card, info);
      } else {
        box.className = "employee-box-2"
        box.append(info, card)
      }

      employeesBox.appendChild(box);
    });
};

  loadContent().catch((error) => {
    console.error(error);
  });
});
