let applications = [];

export function addApplication(data) {
    applications.push(data);
}

export function getApplications() {
    return applications;
}