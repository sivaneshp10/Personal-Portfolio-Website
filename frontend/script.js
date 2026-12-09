const projectsContainer = document.getElementById("projects-container");

const projects = [
    {
        title: "Personal Portfolio Website",
        description:
            "A full-stack personal portfolio website to showcase my skills, projects and experience.",
        technologies:
            "HTML, CSS, JavaScript, Node.js, Express.js, MySQL",
        github_link:
            "https://github.com/sivaneshp10/Personal-Portfolio-Website",
        live_link:
            "https://personal-portfolio-website-navy-five.vercel.app/"
    }
];

function loadProjects() {
    projectsContainer.innerHTML = "";

    projects.forEach((project) => {
        const projectCard = document.createElement("div");

        projectCard.className = "project-card";

        projectCard.innerHTML = `
            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <p>
                <strong>Technologies:</strong>
                ${project.technologies}
            </p>

            <div class="project-links">
                <a href="${project.github_link}" target="_blank">
                    GitHub
                </a>

                <a href="${project.live_link}" target="_blank">
                    Live Demo
                </a>
            </div>
        `;

        projectsContainer.appendChild(projectCard);
    });
}

loadProjects();