const images = [
    {
     src: "https://www.megachess.com/cdn/shop/products/mega-chess-buy-individual-chess-pieces-megachess-8-inch-dark-plastic-king-giant-chess-piece-1099752212.png?v=1751508388",
     title: "Black Chess King",
     tag: "Chess Piece"
    },
    {
     src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Sc0qxSyxhMfcOkhZAPvm10hutK9W2BZf78VaGQolbA&s=10",
     title: "White Chess King",
     tag: "Chess Piece"
    },
    {
     src: "https://www.megachess.com/cdn/shop/products/mega-chess-buy-individual-chess-pieces-megachess-6-inch-dark-plastic-knight-giant-chess-piece-1099752101_1024x.png?v=1751501128",
     title: "Black Chess Knight",
     tag: "Chess Piece"
    },
    {
     src: "https://t3.ftcdn.net/jpg/08/42/47/84/360_F_842478487_uDdSyRNAglAg7CYQEHEWMUoSWOk8lhdJ.jpg",
     title: "White Chess Knight",
     tag: "Chess Piece"
    }
];

images.forEach((image) => {
    document.querySelector(".filter-container").innerHTML += `
        <article class="card">
        <img
                src="${image.src}"
                alt="${image.title}"
             />
            <h3 class="card-title">${image.title}</h3>
            <span class="card-tag">${image.tag}</span>
        </article>
    `;
});
