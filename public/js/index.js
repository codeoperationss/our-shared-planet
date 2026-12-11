document.addEventListener("DOMContentLoaded", () => {

  const loadContent = async () => {
    const response = await fetch("content/en/index.json");
    

    if (!response.ok) {
      throw new Error(`Could not load index.json (${response.status})`);
    }

    const content = await response.json();

    

    document.title = content.title;

    document.querySelector("#tagline").textContent = content.tagline;
    document.querySelector("#focus-areas-heading").textContent = content.focusAreasHeading;
    document.querySelector("#why-heading").textContent = content.whyHeading;
    document.querySelector("#why-explanation").textContent = content.whyExplanation;

    const logo = document.createElement("img");
    logo.src = content.logo.src;
    logo.alt = content.logo.alt;
    document.querySelector("#company-logo").replaceChildren(logo);

    const whyImage = document.createElement("img");
    whyImage.src = content.whyImage.src;
    whyImage.alt = content.whyImage.alt;
    document.querySelector(".project-image-box").replaceChildren(whyImage);

    const focusAreas = document.querySelector("#focus-areas");
    focusAreas.replaceChildren();

    content.focusAreas.forEach((area) => {
      const card = document.createElement("article");
      card.className = "card";

      const heading = document.createElement("h3");
      heading.textContent = area.title;

      const description = document.createElement("p");
      description.textContent = area.description;

      const link = document.createElement("a");
      link.href = area.href;
      link.className = "learn-more";
      link.append(document.createTextNode(area.linkText));

      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = " \u2192";
      link.appendChild(arrow);

      card.append(heading, description, link);
      focusAreas.appendChild(card);
    });
};

  loadContent().catch((error) => {
    console.error(error);
  });
});
