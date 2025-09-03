document.addEventListener('DOMContentLoaded', () =>{
    const prevBtn = document.getElementById('prevbtn');
    const nextBtn = document.getElementById('nextbtn');

    const projectimageleft = document.getElementById('imgtop');
    const projectheadingleft = document.getElementById('headingtopleft');
    const projectbodyleft = document.getElementById('paratopleft');

    const projectimageright = document.getElementById('imgbottom');
    const projectheadingright = document.getElementById('headingbottomright');
    const projectbodyright = document.getElementById('parabottomright');

    const sliderSlides = document.querySelectorAll('.slide');

    let projects = [];
    let currentprojectindex = 0;

    async function loadprojectdata() {
        try {
            const response = await fetch('project_data.txt');
            if (!response.ok) {
                throw new Error('Http error! status: ${response.status}');
            }
            const text = await response.text();
            projects = parseprojectdata(text);
            if(projects.length === 0) {
                console.error("noproject");
                return;
            }
        } catch (error) {
            console.error("Error when loading project data.")
        }
    }
    function parseprojectdata(text) {
        const entries = text.split('---').filter(entry => entry.trim() !== '');

        return entries.map(entry => {
            const lines = entry.trim().split('\n');
            const project = {};

            lines.forEach(line => {
                const [key, value] = line.split(':').map(s => s.trim());
                if (key && value) {
                    project[key] = value;
                }
            });
            return project;
        });
    }
    function updateslidercontent() {
        sliderSlides.forEach(slide => slide.classList.remove('active'));
    }
})