const jobForm = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");

jobForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const company = document.getElementById("company").value;
    const location = document.getElementById("location").value;
    const description = document.getElementById("description").value;

    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");

    jobCard.innerHTML = `
        <h3>${title}</h3>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Location:</strong> ${location}</p>
        <p>${description}</p>

        <div class="card-buttons">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    jobList.appendChild(jobCard);

    // Delete Job
    jobCard.querySelector(".delete-btn").addEventListener("click", () => {
        jobCard.remove();
    });

    // Edit Job
    jobCard.querySelector(".edit-btn").addEventListener("click", () => {
        document.getElementById("title").value = title;
        document.getElementById("company").value = company;
        document.getElementById("location").value = location;
        document.getElementById("description").value = description;

        jobCard.remove();
    });

    jobForm.reset();
});
