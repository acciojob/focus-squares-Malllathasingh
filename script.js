//your JS code here. If required.
const squares = document.querySelectorAll(".square");

squares.forEach((square) => {
    square.addEventListener("mouseenter", () => {

        squares.forEach((item) => {
            if (item !== square) {
                item.style.backgroundColor = "#6F4E37";
            }
        });

    });

    square.addEventListener("mouseleave", () => {

        squares.forEach((item) => {
            item.style.backgroundColor = "#EBE6FA";
        });

    });
});