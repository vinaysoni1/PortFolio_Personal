const projectList = [{
    id: 1,
    number: "01",
    title: "Tudo-List",
    des: "A clean and responsive Todo-List web app built with React and TailwindCSS for managing daily tasks effortlessly.",
    techstack: ["HTML", "React", "TailwindCSS"],
    image: "assets/tudolist.png",
    Livelinks: "https://vinay-tudo.netlify.app/",
    GithubLink: "https://github.com/vinaysoni1",
}, {
    id: 2,
    number: "02",
    title: "NetFlix-Clone",
    des: "A visually appealing and responsive Netflix Clone built using HTML and CSS, featuring a modern user interface inspired by Netflix with movie sections, banners, and attractive layouts.",
    techstack: ["HTML", "CSS"],
    image: "assets/Netflix-clone.png",
    Livelinks: "#",
    GithubLink: "https://github.com/vinaysoni1",
},
 {
    id: 3,
    number: "03",
    title: "Weather-Clone",
    des: "A clean and responsive Weather App UI built using HTML and CSS, featuring an attractive design to display weather information, temperature, and weather conditions.",
    techstack: ["HTML", "CSS"],
    image: "assets/weather-clone.png",
    Livelinks: "weather-cln.netlify.app",
    GithubLink: "https://github.com/vinaysoni1",
},
];

const project = document.querySelector(".projects");

let curindex = 0;
const renderProject = (index) => {
    const projectContent = projectList[index];
    const previosDesabled = curindex === 0;
    const nextDisabled = curindex === projectList.length - 1;

    project.innerHTML = `
    <div class="project-info">
    <h3>${projectContent?.number}</h3>
    <h4>${projectContent?.title}</h4>
    <p>${projectContent?.des}</p>
    <div class="tech-stack">
        ${projectContent?.techstack?.map((tech, i) => {
        return `
            <span key=${i}>${tech}</span>`
    }).join(",")}
    </div>
    <hr />
    <div class="links">

        <a href=${projectContent?.Livelinks}><i class="ph ph-arrow-right"></i></a>
        <a href=${projectContent?.GithubLink}><i class="ph ph-github-logo"></i></a>
    </div>
</div>
<div class="carasoul">

            <img src="${projectContent?.image}"
                 alt="${projectContent?.title}">

            <div class="arrows">

                <a href="#" id="previous" class=${previosDesabled ? "disabled-btn" : " "}>
                    <i class="ph ph-caret-left"></i>
                </a>

                <a  href="#" id="next" class=${nextDisabled ? "disabled-btn" : " "}>
                    <i class="ph ph-caret-right"></i>
                </a>

            </div>

        </div>
`;


    document.getElementById('previous').addEventListener("click", (e) => {
        e.preventDefault();

        if (curindex > 0) {
            curindex--;
            renderProject(curindex)
        }

    })
    document.getElementById('next').addEventListener("click", (e) => {
        e.preventDefault();

        if (curindex < projectList.length - 1) {
            curindex++;
            renderProject(curindex)
        }

    });
}
renderProject(curindex);