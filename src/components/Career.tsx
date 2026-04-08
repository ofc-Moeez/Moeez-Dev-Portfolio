import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer (Student)</h4>
                <h5>Technical Institute</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Started deep-diving into the .NET ecosystem. Developed a comprehensive 
              Pharmaceutical Management System (PharmaCare) as a featured 
              institute project, focusing on secure CRUD operations and database 
              integrity using SQL Server.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>PhantomDev (Personal Brand)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Launched "PhantomDev" to provide professional web solutions. Currently 
              developing a high-performance E-commerce platform using ASP.NET Core MVC 
              for local clients, integrating secure payment gateways and optimized 
              product management systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ASP.NET Core Specialist</h4>
                <h5>Full Stack Solutions</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Mastering .NET 10 and modern backend architectures. Focused on building 
              scalable APIs and production-ready applications. My goal is to deliver 
              top-tier software services that help businesses automate their 
              workflows efficiently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
