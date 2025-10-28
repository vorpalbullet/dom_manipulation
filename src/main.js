const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

// Add the following elements to the container using ONLY JavaScript DOM methods:

// a <p> with red text that says “Hey I’m red!”
const red = document.createElement("p");
red.style.color = "red";
red.textContent = "Hey I'm red!";
container.appendChild(red);

// an <h3> with blue text that says “I’m a blue h3!”
const blueHeader = document.createElement("h3");
blueHeader.style.color = "blue";
blueHeader.textContent = "I'm a blue h3!";
container.appendChild(blueHeader);

// a <div> with a black border and pink background color
const pinkDiv = document.createElement("div");
pinkDiv.style.cssText = "border: 2px solid black; background-color: pink;";

// with the following elements inside of it:
//     * another <h1> that says “I’m in a div”
const h1 = document.createElement("h1");
h1.textContent = "I'm in a div";
pinkDiv.appendChild(h1);

//     * a <p> that says “ME TOO!”
const p = document.createElement("p");
p.textContent = "ME TOO!";
pinkDiv.appendChild(p);

//     * Hint for this one: after creating the <div> with createElement, append
//       the <h1> and <p> to it before adding it to the container.
container.appendChild(pinkDiv);
