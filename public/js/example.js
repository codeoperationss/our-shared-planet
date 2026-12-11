/* This is an example fetch JS. In here, you paste your JS loads the page from your json.
This js file is ONLY FOR EXACT PAGES.
SHARED JS is for HEADER, NAV BAR, FOOTER, ETC. 
*/

document.addEventListener("DOMContentLoaded", () => {
 //remember to select your json, its in content
  const loadContent = async () => {
    const response = await fetch("content/en/index.json");
    
    // Change file name in this error message
    if (!response.ok) {
      throw new Error(`Could not load index.json (${response.status})`);
    }

    const content = await response.json();

    

    document.title = content.title;

    // From this line, put your code in brother. YOU CAN DO THIS BROTHER
};

  loadContent().catch((error) => {
    console.error(error);
  });
});
