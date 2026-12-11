
let contactForm = document.querySelector('#contactForm')
let firstName = document.querySelector('#firstName');
let lastName = document.querySelector('#lastName');
let email = document.querySelector('#email');
let comments = document.querySelector('#comments');
let subButton = document.querySelector('#subButton');
let reqField = document.querySelector('#reqField');


if(firstName && lastName && email && subButton && comments && contactForm && reqField) {

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const contactBody = {
    firstName:firstName.value,
    lastName:lastName.value,
    email:email.value,
    comments:comments.value
    };

    const reqData = {
    "Content-Type": "application/json"
    };

    fetch('/formRequest', {
        method: 'POST',
        headers: reqData,
        body: JSON.stringify(contactBody),
    })


    .then((res) => {
        if (!res.ok) {
            throw new Error(`User request failed, status Error: ${res.status} `)
        }
        return res.json();
    })

        
    .then((resData) => {
            console.log(resData);
        if (reqField) {
            reqField.textContent = `Hello ${resData.firstName} ${resData.lastName}, thank you for signing up and sending a message, we will contact you at ${resData.email}`
            contactForm.reset();
        }

        })

    .catch((error) => {
            console.error('Error occurred when submitting:', error);
            reqField.textContent = 'Error when submitting form, Please try again';
   
        });
       

        });

    
};
    
document.addEventListener('DOMContentLoaded', () => {

    fetch("content/en/contact.json")
    .then(response => response.json())
    .then(responseData => {

        console.log(responseData);

        document.getElementById("contactTitle").textContent = responseData.contactTitle;
        document.getElementById("contactLegend").textContent = responseData.contactLegend;
        document.getElementById("subButton").textContent = responseData.subButton;
        document.getElementById("reqField").textContent = responseData.reqMessage;
        document.getElementById("idFirstName").textContent = responseData.firstName;
        document.getElementById("idLastName").textContent = responseData.lastName;
        document.getElementById("idEmail").textContent = responseData.email;
        document.getElementById("idComments").textContent = responseData.comments;
        document.getElementById("pageTitle").textContent = responseData.title;

    })
    .catch(error => {
        console.error("Error fetching the JSON content:", error);
    });

});
