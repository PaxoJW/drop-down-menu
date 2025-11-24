import "./style.css";

const dropBtn = document.querySelector("#drop-btn");
const dropCont = document.querySelector("ol");

document.addEventListener("click", (e) => {
    const withinBtn = e.composedPath().includes(dropBtn);
    const withinDropMenu = e.composedPath().includes(dropCont);
    

    if (withinBtn) {
        dropCont.classList.toggle("invisible");
        dropCont.classList.toggle("visible");
        return; //need to return this to make sure only one branch is fired at a time
    }

    if (!withinDropMenu) {
        dropCont.classList.remove("visible");
        dropCont.classList.add("invisible");
    }
});
