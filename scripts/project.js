const projectList = [{
    id: 1,
    number: "01",
    title: "Fullstack Thread Clone",
    des: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi, error?",
    techstack: ["mongoDB", "React", "JS", "Express"],
    image: "assets/project1.webp",
    Livelinks: "#",
    GithubLink: "#",
}, {
    id: 2,
    number: "02",
    title: "SAAS Canva Website",
    des: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi, error?",
    techstack: ["mongoDB", "React", "JS", "Express"],
    image: "assets/project2.webp",
    Livelinks: "#",
    GithubLink: "#",
}];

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
            <span key=${i}>${tech}
            </span>
            `;

    }).join("")}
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

                <a href="#" id="previous" class="${previosDesabled ? "disabled-btn" : " "}">
                    <i class="ph ph-caret-left"></i>
                </a>

                <a  href="#" id="next" class="${nextDisabled ? "disabled-btn" : " "}">
                    <i class="ph ph-caret-right"></i>
                </a>

            </div>

        </div>
`;
}
project.addEventListener("click", (e) => {
    e.preventDefault();

    if (e.target.closest("#previous")) {
        if (curindex > 0) {
            curindex--;
            renderProject(curindex);
        }
    }

    if (e.target.closest("#next")) {
        if (curindex < projectList.length - 1) {
            curindex++;
            renderProject(curindex);
        }
    }
});

renderProject(curindex);



{/* <div class="project-info">
    <h3>01</h3>
    <h4>Fullstack Thread Clone</h4>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi, error?</p>
    <div class="tech-stack">
        <span>MongoDB</span>
        <span>MongoDB</span>
    </div>
    <hr />
    <div class="links">

        <a href=""><i class="ph ph-arrow-right"></i></a>
        <a href=""><i class="ph ph-github-logo"></i></a>
    </div>
</div> */}

//  <div class="carasoul">
//                     <img src="assets/project1.webp" alt="">

//                     <div class="arrows">
//                         <a href="#"><i class="ph ph-caret-left"></i></a>
//                         <a href="#"><i class="ph ph-caret-right"></i></a>
//                     </div>
//                 </div>


// document.getElementById('previous').addEventListener("click", (e)=>{
//     e.preventDefault();

//     if(curindex>0){
//         curindex--;
//         renderProject(curindex)
//     }

// })
// document.getElementById('next').addEventListener("click", (e)=>{
//     e.preventDefault();

//     if(curindex<projectList.length-1){
//         curindex++;
//         renderProject(curindex)
//     }

// }) ;   
// };
// renderProject(curindex);