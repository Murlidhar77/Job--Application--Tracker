import { Renderdata } from "./application.js";
import { getApplications } from "../service/applicationservice.js";

let tablebody = document.querySelector("#table-body-one");

const application = getApplications();

let totaldiv = document.querySelector("#total-app");
totaldiv.textContent = application.length;

let activediv = document.querySelector("#active-app");
activediv.textContent = Countactive();

let offerdiv = document.querySelector("#offer-app")
offerdiv.textContent=(Countindi("offer"))


let interviewdiv = document.querySelector("#interview-app")
interviewdiv.textContent=(Countindi("interview"))

function Countindi(string) {
    const application = getApplications()
    let count = 0;
    application.forEach(element => {
        if (element.status===string) {
            count++
        }
    });
    return count
}

function Countactive() {
  const application = getApplications();
  const filtereapplication = application.filter((val) => {
    return val.status !== "rejected" && val.status !== "saved";
  });
  return filtereapplication.length;
}

Renderdata(tablebody);
