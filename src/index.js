import "./style.css";

const dropBtn = document.querySelector("button");
const dropCont = document.querySelector("ol");

document.addEventListener("click", (e) => {
    const witihinBoundaries = e.composedPath().includes(dropBtn);
    if (witihinBoundaries) {
        dropCont.classList.toggle("invisible");
        dropCont.classList.toggle("visible");
    }

    if (!witihinBoundaries) {
        dropCont.classList.remove("visible");
        dropCont.classList.add("invisible");
    }
});
