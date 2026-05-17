import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>JAVA BACKEND DEVELOPMENT</h3>
<h4>Scalable Backend Solutions & Enterprise Applications</h4>
<p>
  Java Backend Developer experienced in building scalable enterprise applications
  using Spring Boot, Microservices, and REST APIs for banking and business systems.
  Skilled in Agile development, backend architecture, database management, and
  AI-powered application development.
</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">java</div>
                <div className="what-tags">Html</div>
                <div className="what-tags">REST &amp; real-time APIs</div>
                <div className="what-tags">mySQL</div>
                <div className="what-tags">microservices</div>
                <div className="what-tags">spring boot</div>
                <div className="what-tags">junit &amp; Mockito</div>
                <div className="what-tags">css</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>JAVA BACKEND ENGINEERING</h3>
<h4>Building Scalable APIs & High-Performance Systems</h4>
<p>
  Backend-focused developer with experience delivering enterprise-grade applications
  using Java, Spring Boot, and Microservices for global banking solutions.
  Passionate about creating secure, scalable, and efficient systems with clean
  architecture, REST APIs, and modern development practices.
</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">java</div>
                <div className="what-tags">Html</div>
                <div className="what-tags">REST &amp; real-time APIs</div>
                <div className="what-tags">mySQL</div>
                <div className="what-tags">microservices</div>
                <div className="what-tags">spring boot</div>
                <div className="what-tags">junit &amp; Mockito</div>
                <div className="what-tags">css</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
