
import places from "../data/discover.mjs";

const discoverGrid = document.querySelector("#discover-grid");

// Generates a card for each interesting place
function displayPlaces(places) {
  places.forEach((place) => {
    const card = document.createElement("article");
    card.classList.add("place-card");

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");

    image.src = place.image;
    image.alt = `View of ${place.name}`;
    image.loading = "lazy";
    image.width = 300;
    image.height = 200;

    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";
    button.type = "button";

    card.append(
      heading,
      figure,
      address,
      description,
      button
    );

    discoverGrid.appendChild(card);
  });
}

// Display all the interesting places
displayPlaces(places);

