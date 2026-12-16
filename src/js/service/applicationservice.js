let STORAGE_KEY = "application"
let STORAGE_KEY2 = "Interview"
let applications = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let Interview = JSON.parse(localStorage.getItem(STORAGE_KEY2)) || []


function SavedInterview() {
    localStorage.setItem(STORAGE_KEY2,JSON.stringify(Interview))
}

function Saveapplication() {
    localStorage.setItem(STORAGE_KEY,JSON.stringify(applications))
}

export function DeleteRow(id) {
  applications = applications.filter((val)=> val.id !== id)
  localStorage.setItem("application",JSON.stringify(applications))
}

export function addinterview(data) {
    Interview.push({
        id:Date.now,
        status:"upcoming",
        ...data
        })
        SavedInterview()
}

export function Updateinterview(id) {
    Interview = Interview.map((val)=>(
        val.id === id ? {...val, status:"completed"} : val
    ))
    SavedInterview()
}

export function addApplication(data) {
    applications.push({
        id:Date.now()
        ,...data
    });
    Saveapplication()
}

export function getInterview() {
    return Interview;
}

export function getApplications() {
    return applications ;
}