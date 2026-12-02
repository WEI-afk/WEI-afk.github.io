const projects = document.querySelectorAll(".project-list .project");
let previewed = document.querySelector(".project-list .is-previewed");

function preview(project) {
  if (project === previewed) return;

  previewed?.classList.remove("is-previewed");
  project.classList.add("is-previewed");
  previewed = project;
}

for (const project of projects) {
  const link = project.querySelector(".project-link");
  const row = project.querySelector(".project-row");

  row.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") preview(project);
  });
  link.addEventListener("focus", () => preview(project));
}
