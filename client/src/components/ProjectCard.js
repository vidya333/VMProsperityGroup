import React, { useEffect, useState } from "react";
import api from "../api"; // 1. Use your custom api instance
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Navigation } from "swiper/modules";
import { API } from '../config';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./ProjectCard.css";
import EnquiryModal from "./EnquiryModal";

// Helper to handle both Cloudinary and Local paths
const getFullUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path; 
  return `${API}${path}`; 
};

export default function ProjectCard() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedBrochure, setSelectedBrochure] = useState("");
  const [prefillMessage, setPrefillMessage] = useState("");

  useEffect(() => {
    // 2. Use api.get instead of axios.get
    api.get("/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  if (projects.length === 0) {
    return <div className="text-center py-5">Loading projects...</div>;
  }

  const handleBrochureClick = (brochureUrl, projectTitle) => {
    setSelectedBrochure(getFullUrl(brochureUrl)); // Store full URL
    setPrefillMessage(`I am interested in the brochure for: ${projectTitle}`);
    setShowModal(true);
  };

  const handleFormSuccess = () => {
    if (selectedBrochure) {
      window.open(selectedBrochure, "_blank"); // Opens full URL (Cloudinary or Local)
      setSelectedBrochure("");
    }
  };

  return (
    <section className="project-card-section container my-5">
      <Swiper modules={[Navigation]} spaceBetween={30} slidesPerView={1} navigation={false}>
        {projects.map((project) => (
          <SwiperSlide key={project._id}>
            <ProjectSlide project={project} onBrochureClick={handleBrochureClick} />
          </SwiperSlide>
        ))}
        <CustomNavButtons />
      </Swiper>

      {showModal && (
        <EnquiryModal
          onClose={() => setShowModal(false)}
          onSuccess={handleFormSuccess}
          prefillMessage={prefillMessage}
        />
      )}
    </section>
  );
}

function ProjectSlide({ project, onBrochureClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Process all images through getFullUrl
  const projectImages = project.images.map(img => getFullUrl(img));

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? projectImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === projectImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="project-card d-flex flex-column flex-lg-row">
      <div className="image-container mx-auto" style={{ maxWidth: "350px" }}>
        <img
          src={projectImages[currentIndex]} // Correct URL
          alt={project.title}
          className="img-fluid"
        />
        <button className="nav-btn left" onClick={prevImage}>❮</button>
        <button className="nav-btn right" onClick={nextImage}>❯</button>

        <div className="dots">
          {projectImages.map((_, index) => (
            <span
              key={index}
              className={index === currentIndex ? "dot active" : "dot"}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>

      <div className="details-container py-4 ps-lg-5 ms-lg-5">
        <h2>{project.title}</h2>
        <h3>{project.subtitle}</h3>
        <p>{project.description}</p>

        <ul>
          {project.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>

        <p className="fw-bold">Where business meets opportunity!</p>
        <p>Book your space now – Limited availability!</p>

        <div className="d-flex gap-2 flex-wrap">
          <button
            className="standard-btn w-auto"
            onClick={() => onBrochureClick(project.brochure, project.title)}
          >
            Download Brochure
          </button>
          <a
            href={`https://wa.me/${project.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="standard-btn w-auto text-decoration-none"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${project.email}`}
            className="standard-btn w-auto text-decoration-none"
          >
            Email Us
          </a>
        </div>
      </div>
    </div>
  );
}

function CustomNavButtons() {
  const swiper = useSwiper();
  return (
    <div className="custom-nav-buttons text-center mt-3">
      <button className="btn btn-outline-dark mx-2" onClick={() => swiper.slidePrev()}>
        ⬅ Prev Project
      </button>
      <button className="btn btn-outline-dark mx-2" onClick={() => swiper.slideNext()}>
        Next Project ➡
      </button>
    </div>
  );
}
