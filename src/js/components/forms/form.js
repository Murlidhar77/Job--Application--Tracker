
import { addApplication } from "../../services/applicationService.js";

export function initApplicationForm() {

    const form = document.getElementById("applicationForm");

    if (!form) return;

    function Createdata(form) {

        let data = Object.fromEntries(new FormData(form));

        for (const key in data) {
            if (typeof data[key] === "string") {
                data[key] = data[key].trim();
            }
        }

        return data;
    }

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const values = Createdata(form);

        addApplication(values);

        form.reset();

        console.log(values);

    });

}
