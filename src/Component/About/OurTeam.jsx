
import { useEffect, useRef, useState } from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const teamData = [
  {
    id: 1,
    name: "Jamey Blewitt",
    position: "Owner & Auctioneer",
    imgSrc: "/assets/our-team/Jamey Blewitt.webp",
    profileImgSrc: "/assets/our-team/Jamey Blewitt.jpg",
    description:
      "Jamey, a history graduate, former teacher, and Army Reserve NCO, founded JB Military Antiques, sourcing and auctioning rare military collectibles globally.",
    socialLinks: [
      { iconClass: "fa-solid fa-envelope", link: "mailto:jamey@jbmilitaryantiques.com.au" }
    ],
  },
  {
    id: 2,
    name: "Ed Robinson",
    position: "Researcher and Commonwealth Medals & Badges Specialist",
    imgSrc: "/assets/our-team/Ed Robinson.webp",
    profileImgSrc: "/assets/our-team/Ed Robinson.jpg",
    description:
      "Ed also specializes in researching medal groups and family military history for the auctions and our website.",
    socialLinks: [
      { iconClass: "fa-solid fa-envelope", link: "mailto:robinson6263@hotmail.com" }
    ],
  },
  {
    id: 3,
    name: "Nathan L. Williams",
    position: "Head Medal Mounter",
    imgSrc: "/assets/our-team/Nathan L. Williams.webp",
    profileImgSrc: "/assets/our-team/Nathan L. Williams.jpg",
    description:
      "Nathan, head medal mounter since 2019, expertly mounts medals for WA Police, ADF, and government agencies, ensuring correct placement and advising on missing awards.",
    socialLinks: [
      { iconClass: "fa-solid fa-envelope", link: "mailto:nathan@jbmilitaryantiques.com.au" }
    ],
  },
  {
    id: 4,
    name: "Carl Konstz",
    position: "CEO",
    imgSrc: "/assets/our-team/Carl Konstz.webp",
    profileImgSrc: "/assets/our-team/Carl Konstz.jpg",
    description:
      "Carl, a medal mounter since 13, joined in 2024, combining expert knowledge, precision, and humor while managing medal projects and parcels.",
    socialLinks: [
      { iconClass: "fa-solid fa-envelope", link: "mailto:nathan@jbmilitaryantiques.com.au" }
    ],
  },
  {
    id: 5,
    name: "Les Emery",
    position: "Firearms Expert ",
    imgSrc: "/assets/our-team/Les Emery.webp",
    profileImgSrc: "/assets/our-team/Les Emery.jpg",
    description:
      "Les, a former Signals officer and mining veteran, has collected for decades, advises on licensed firearms, and volunteers at arms and armour events.",
    socialLinks: [
      { iconClass: "fa-solid fa-envelope", link: "mailto:lsee@bigpond.com" }
    ],
  },


];

export default function OurTeam() {
  // const carouselRef = useRef(null);

  // const options = {
  //   loop: true,
  //   margin: 30,
  //   autoplay: true,
  //   autoplayTimeout: 3000,
  //   smartSpeed: 2000,
  //   autoplayHoverPause: true,
  //   responsive: {
  //     0: { items: 1 },
  //     600: { items: 2 },
  //     1200: { items: 3 },
  //   },
  // };

  return (
    <div className="ourteam_wrap">
      <div className="container">
        <div className="row">
          <div className="title">
            <h3 className="text-center">Our Team</h3>
          </div>
        </div>

        <div>
          <div className="row">
            {teamData.map((member) => (
              <div className="col-12 col-md-4">
                <div key={member.id} className="item">
                  <div className="teamcard">
                    <div className="team-img position-relative">
                      <img
                        src={member.imgSrc}
                        alt={member.name}
                        className="position-relative"
                      />
                      {/* <div className="backhoverbox">

                      </div> */}
                    </div>
                    <div className="team__text position-relative">
                      <p className="mt-3">{member.description}</p>
                      <div className="customTeamName">
                        <div className="sociel-mediaicons d-flex justify-content-between px-4 mt-2">
                          {member.socialLinks.map((link, index) => (
                            <div key={index} className="icons-links d-flex mx-auto" >
                              <a className="z-3" href={link.link}>
                                <i className={link.iconClass} ></i>
                              </a>
                            </div>
                          ))}
                        </div>
                        <div className="team__title mt-3 mx-auto">
                          <h4>{member.name}</h4>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

