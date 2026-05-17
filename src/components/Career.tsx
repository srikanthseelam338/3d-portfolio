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
                <h4>Java Backend Developer</h4>
                {/* <h5>CallHQ.ai</h5> */}
              </div>
              <h3></h3>
            </div>
            <p>
             Java Backend Developer with 2+ years of experience in Java, Spring Boot,
              Microservices, and REST API development at Virtusa for Citi Bank.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Virtusa</h4>
                <h5>2+ years · Hyderabad</h5>
              </div>
              <h3>2021–23</h3>
            </div>
            <p>
           Java Backend Developer with 2+ years of experience in Java,
           Spring Boot, Microservices, and REST API development at Virtusa for Citi Bank.
           
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>GRADUATE</h4>
                <h5>University of Hertfordshire</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
           MSc graduate in Computer Science from University of Hertfordshire with
           hands-on experience in AI-based defect detection using TensorFlow and Flask.
           Skilled in building scalable backend systems, Agile development, and problem-solving.
            </p>
          </div>
          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sf Engineer</h4>
                <h5>Infogain</h5>
              </div>
              <h3>2013-16</h3>
            </div>
            <p>
              Software engineering across enterprise projects, contributing to
              design, development, and delivery of business applications.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Career;
