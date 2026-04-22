import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Componets/NavBar/NavBar.jsx'
import Hero from './Componets/Hero/Hero.jsx'
import About from './Componets/About/About.jsx'
import Education from './Componets/Education/Education.jsx'
import Info from './Componets/Info/Info.jsx'
import MyProject from './Componets/MyProject/MyProject.jsx'
import ProjectDetails from './Componets/MyProject/ProjectDetails.jsx'
import Contact from './Componets/Contact/Contact.jsx'
import Footer from './Componets/Footer/Footer.jsx'
import './App.css'

const App = () => {
  const [pageTheme, setPageTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', pageTheme)
    document.body.style.backgroundColor = pageTheme === 'dark' ? '#1d2130' : '#fdfdfd'  // ← هون بس
    document.body.style.transition = '0.3s'                                               // ← وهون بس
  }, [pageTheme])

  const handleTheme = () => {
    setPageTheme((oldTheme) => (oldTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <BrowserRouter>
      <Navbar currentTheme={pageTheme} changeTheme={handleTheme} />

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <section id="home">
                <Hero currentTheme={pageTheme} />
              </section>

              <section id="aboutme" className="page-section">
                <About currentTheme={pageTheme} />
              </section>

              <section id="education" className="page-section">
                <Education currentTheme={pageTheme} />
              </section>

              <section id="info" className="page-section">
                <Info currentTheme={pageTheme} />
              </section>

              <section id="projects">
                <MyProject currentTheme={pageTheme} />
              </section>

              <section id="contact" className="page-section">
                <Contact currentTheme={pageTheme} />
              </section>

              <Footer currentTheme={pageTheme} />
            </main>
          }
        />

        <Route
          path="/project1"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Flora"
              description="Flora is a front-end landing page for a plant shop . It features a modern, aesthetic design with calming colors. Built using HTML and CSS, it highlights key sections like product and categories . There is a smooth user experience with basic layout responsiveness."
              languages="HTML5, CSS3"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/flora"
            />
          }
        />

        <Route
          path="/project2"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Blog Website"
              description="A responsive blog website built with HTML, CSS3, JavaScript, and React. Features a newsletter subscription, dynamic blog post grid, and login/signup pages with a clean modern layout."
              languages="HTML5, CSS3, JavaScript"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/interview-project"
            />
          }
        />

        <Route
          path="/project3"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Dashboard"
              description="A responsive admin dashboard built with React, connected to a Laravel API. Supports full CRUD operations with a clean and modern UI, Reusable components ."
              languages="HTML5, CSS3, JavaScript"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/Dashboard-project"
            />
          }
        />

        <Route
          path="/project4"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Educational Platform"
              description="EduPress is a front-end website template designed for educational institutions or online learning platforms. The layout includes sections for courses, teachers, student testimonials, and call-to-action banners. It is built with HTML and CSS, showcasing structured content and a clean layout."
              languages="HTML5, CSS3"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/EduPress-project"
            />
          }
        />

        <Route
          path="/project5"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Trippy Project"
              description="Trippy is a multi-page React application, using React Router to manage page-level navigation with smooth transitions."
              languages="HTML5, CSS3, React"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/Trippy-project"
            />
          }
        />

        <Route
          path="/project6"
          element={
            <ProjectDetails
              currentTheme={pageTheme}
              title="Shop"
              description="An online shoe store focused on browsing experience and product search,The project was developed using JavaScript and CSS,The design aims to provide a simple and fast shopping experience that helps users find their desired products efficiently."
              languages="HTML5, CSS3, JavaScript"
              framework="None"
              libraries="None"
              github="https://github.com/aboalhosenyara0-maker/Crazy-project"
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App