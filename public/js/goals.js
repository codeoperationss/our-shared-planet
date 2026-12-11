/*
- Goal content comes through the Express GET route.
- Its storage location is managed by server.js
*/

fetch("content/en/goals.json", { cache: "no-store" })
    .then(function (response) {
        return response.json();
    })
    .then(function (data){
        document.title = data.pageTitle;

      /*
      shared.js supplies the company name, navigation and footer.
      The logo stays here because its image details come from goals.json
      */
        
        const logoContainer = document.querySelector("#logo-container");

        const logo = document.createElement("img");
        logo.src = data.logo.src;
        logo.alt = data.logo.alt;

        logoContainer.appendChild(logo);
           
       const introduction = document.querySelector("#page-introduction");

       const heading = document.createElement("h1");
       heading.textContent = data.heading;
       introduction.appendChild(heading);

       const paragraph = document.createElement("p");
       paragraph.textContent = data.introduction;
       introduction.appendChild(paragraph);

       const goalsContainer = document.querySelector("#goals-container");

       for (let i = 0; i < data.goals.length; i++) {

            const goal = data.goals[i];

            const goalSection = document.createElement("section");
            goalSection.classList.add("goal");
            goalSection.id = "goal-" + (i + 1);

            const goalImage = document.createElement("img");
            goalImage.src = goal.image;
            goalImage.alt = goal.alt;
            goalImage.classList.add("goal-image");

            const goalHeading = document.createElement("h2");
            goalHeading.textContent = goal.title;

            const goalText = document.createElement("p");
            goalText.textContent = goal.description;

            /*
            - Keep the heading & description in one container so the layou
            - treats them as a single column beside the photo
            */

            const goalContent = document.createElement("div");
            goalContent.classList.add("goal-content");

            goalContent.appendChild(goalHeading);
            goalContent.appendChild(goalText);

            goalSection.appendChild(goalImage);
            goalSection.appendChild(goalContent);

            goalsContainer.appendChild(goalSection);

            // Add strips between sections, leaving none after final goal
           
            if (i < data.goals.length - 1) {
                const divider = document.createElement("div");
                divider.classList.add("goal-divider");
                goalsContainer.appendChild(divider);
            }     
        }
    
        /*
        - Keep the action section seperate from individual goal rows,
        - allowing everyone to expand the advice without changing the alternating photo layout
        */

        const actionContainer = document.querySelector("#action-container");

        const actionHeading = document.createElement("h2");
        actionHeading.textContent = data.actionHeading;

        const actionList = document.createElement("ul");

        for (let i = 0; i < data.actions.length; i++) {
            const actionItem = document.createElement("li");
            actionItem.textContent = data.actions[i];
            actionList.appendChild(actionItem);
        }

        actionContainer.appendChild(actionHeading);
        actionContainer.appendChild(actionList);

        // Follow the home link after the JSON has created the sections.
        if (window.location.hash) {
            const linkedGoal = document.getElementById(
                window.location.hash.substring(1)
            );

            if (linkedGoal) {
                linkedGoal.scrollIntoView();
            }
        }

    })

    .catch(function (error) {

        /*
        Check browser console if content doesnt appear
        See wether its an issue with the styling of the page or data loading issue.
        */

       console.error("Could not load or display goal content:", error);

    });

