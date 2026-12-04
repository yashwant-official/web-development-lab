


const projects = [
    {
        name: "Portfolio Website",
        category: "Web Development",
        budget: 5000,
        completed: true
    },
    {
        name: "E-commerce Website",
        category: "Web Development",
        budget: 10000,
        completed: true
    },
    {
        name: "Weather App",
        category: "JavaScript",
        budget: 3000,
        completed: false
    },
    {
        name: "Calculator",
        category: "JavaScript",
        budget: 2000,
        completed: true
    }
];


const projectNames = projects.map(project => project.name);


const completedProjects = projects.filter(
    project => project.completed === true
);


const totalBudget = projects.reduce(
    (total, project) => total + project.budget,
    0
);


const copiedProjects = [...projects];


copiedProjects.push({
    name: "Blog Website",
    category: "Web Development",
    budget: 4000,
    completed: false
});


let projectHTML = "";

for (const project of projects) {
    projectHTML += `
        <div class="project-card">
            <h3>${project.name}</h3>
            <p>Category: ${project.category}</p>
            <p>Budget: ₹${project.budget}</p>
            <p>Status: ${project.completed ? "Completed" : "Pending"}</p>
        </div>
    `;
}


document.getElementById("projects").innerHTML = projectHTML;


let filteredHTML = "";

completedProjects.forEach(project => {
    filteredHTML += `<p>${project.name}</p>`;
});

document.getElementById("filteredProjects").innerHTML = filteredHTML;


document.getElementById("totalBudget").textContent =
    `Total Budget: ₹${totalBudget}`;


document.getElementById("projectNames").textContent =
    projectNames.join(", ");

console.log("Original projects:", projects);
console.log("Copied projects:", copiedProjects);
console.log("Original array length:", projects.length);
console.log("Copied array length:", copiedProjects.length);
