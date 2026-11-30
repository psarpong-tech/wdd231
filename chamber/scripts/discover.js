import places from "../data/discover.mjs";

const cards = document.querySelector('#cards');


function displayPlaces(places) {
    places.forEach((place) => {
        const card = document.createElement('div');
        card.classList.add("place-card");

        const cardContent = document.createElement('article');
        const title = document.createElement('h2');
        title.textContent = place.name;
        const imageFigure = document.createElement('figure');
        const image = document.createElement('img');

        
        image.setAttribute('src', place.image);
        image.setAttribute('alt', `image of ${place.name}`);
        image.setAttribute('loading', 'lazy');
        image.setAttribute('width', '300');
        image.setAttribute('height', '200');

        imageFigure.appendChild(image);

        const address = document.createElement('address');
        address.textContent = place.address;

        const description = document.createElement('p');
        description.textContent = place.description;

        const button = document.createElement('button');
        button.textContent = "Learn More";
        button.type = "button";

        cardContent.appendChild(title);
        cardContent.appendChild(imageFigure);
        cardContent.appendChild(address);
        cardContent.appendChild(description);
        cardContent.appendChild(button);

        card.append(cardContent);

        cards.appendChild(card)
    })
}

displayPlaces(places);