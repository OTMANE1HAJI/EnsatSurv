import React from "react";
import "./Home.scss";
import Featured from "../../components/featured/Featured";
import Slide from "../../components/slide/Slide";
import CatCard from "../../components/catCard/CatCard";
import ProjectCard from "../../components/projectCard/ProjectCard";
import { cards, projects } from "../../data";

function Home() {
  return (
    <div className="home">
      <Featured />
      <Slide slidesToShow={5} arrowsScroll={5}>
        {cards.map((card) => (
          <CatCard key={card.id} card={card} />
        ))}
      </Slide>
      <div className="features">
        <div className="container">
          <div className="item">
            <h1>EnsatSurvey : Connecter, Collaborer et Catalyser l`Excellence Étudiante et Professionnelle</h1>
            <div className="title">
              <img src="./img/check.png" alt="" />
              ENSAT Connect
            </div>
            <p>
            Partage de Connaissances pour Étudiants et Diplômés.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              ENSAT Nexus
            </div>
            <p>
            Renforcer les Liens Professionnels et l`Innovation Étudiante
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              ENSAT Forge 
            </div>
            <p>
            Stimuler l`Innovation et l`Esprit Entrepreneurial.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              ENSAT Stage
            </div>
            <p>
            Facilite les stages et le développement de carrière en mettant en relation les étudiants de 
            l`ENSAT avec des opportunités concrètes dans leur domaine d`étude.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              ENSAT Réseau Pro 
            </div>
            <p>
            Etablir des liens avec des professionnels de leur domaine, 
            ouvrant ainsi des portes vers des opportunités d`emploi et de collaboration.
            </p>
          </div>
          <div className="item">
            <video src="./img/video.mp4" controls />
          </div>
        </div>
        
        
      </div>
      <div className="explore">
        <div className="container">
          <h1>Explore the marketplace</h1>
          <div className="items">
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/writing-translation.32ebe2e.svg"
                alt=""
              />
              <div className="line"></div>
              <span>Advices</span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/programming.9362366.svg"
                alt=""
              />
              <div className="line"></div>
              <span>Projects</span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/business.bbdf319.svg"
                alt=""
              />
              <div className="line"></div>
              <span>Stages</span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/data.718910f.svg"
                alt=""
              />
              <div className="line"></div>
              <span>Jobs</span>
            </div>

          </div>
        </div>
      </div>
      

    </div>
  );
}

export default Home;
