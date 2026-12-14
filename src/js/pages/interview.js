import { initInterviewForm } from "../components/forms2/form2.js";


async function OpenInterviewForm() {
    let response = await fetch("/src/js/components/forms2/forms2.html")
    let html = await response.text();

    document.getElementById("modal-container").innerHTML= html;
    initInterviewForm()
}

document.addEventListener("click",function (e) {
    if (e.target.closest("add-application-btn")) {
        OpenInterviewForm()        
    }  
})
