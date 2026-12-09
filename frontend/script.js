const projectsContainer = document.getElementById("projects-container");

async function loadProjects() {
    try {
        const response = await fetch("http://localhost:5000/api/projects");

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const projects = await response.json();

        projectsContainer.innerHTML = "";

        if (projects.length === 0) {
            projectsContainer.innerHTML = "<p>No projects available.</p>";
            return;
        }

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

    } catch (error) {

        console.error("Error loading projects:", error);

        projectsContainer.innerHTML =
            "<p>Unable to load projects. Please try again later.</p>";
    }
}

loadProjects();