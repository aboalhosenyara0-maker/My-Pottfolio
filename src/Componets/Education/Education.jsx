import './Education.css'
import BG2 from '../../assets/line.svg'
const Education = ({ currentTheme }) => {
    return (
        <section className={`Education ${currentTheme === 'dark' ? 'Education-dark' : ''}`} id="education">
        <div className="EducationContainer">
            <div className="EducationHeader">
            <p className="EducationTitle1">Education and Experience</p>
            <h2 className="EducationTitle2">Education & Experience</h2>
            </div>
            <div className="EducationContent">
            <div className="EducationColumn">
                <div className="line">
                    <img src={BG2} alt="line" className="lineImg" />
                    </div>
                <div className="EducationAll">
                <div className="EducationInfo">
                    <h3 className="Title">Education</h3>
                    <p className="Description">
                    Bachelor’s Degree in Information Engineering — Computer Technology Damascus University, Graduated (2022 – 2023) Developed a strong foundation in data structures and web technologies.
                    </p>
                </div>

                <div className="EducationInfo">
                    <h3 className="Title">Skills/Specializations</h3>
                    <p className="Description">
                    Frontend Development : HTML, CSS, JavaScript, React.js, Tailwind CSS, Bootstrap.
                    </p>
                </div>
                </div>
            </div>

            <div className="EducationColumn">
                <div className="line">
            <img src={BG2} alt="line" className="lineImg" />
        </div>
                <div className="EducationAll">
                <div className="EducationInfo">
                    <h3 className="Title">Education</h3>
                    <p className="Description">
                    Frontend Developer Intern — Vica Web Solution (October 2025 - March 2026).
                    </p>
                </div>

                <div className="EducationInfo">
                    <h3 className="Title">Skills/Specializations</h3>
                    <p className="Description">
                    React Developer Dived into React, learning components, hooks, React Router, and state management while building real-world projects.
                    </p>
                </div>
                </div>
            </div>

            </div>
        </div>
        </section>
    )
}

export default Education