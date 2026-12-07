let STORAGE_KEY = "application"

let applications = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];


function Saveapplication() {
    localStorage.setItem(STORAGE_KEY,JSON.stringify(applications))
}

export function addApplication(data) {
    applications.push({
        id:Date.now()
        ,...data
    });
    Saveapplication()
}

export function getApplications() {
    return applications;
}