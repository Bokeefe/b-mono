import { useEffect } from "react";

import ClaimjumpersTitle from "../../components/ClaimjumpersTitle/ClaimjumpersTitle.component";
import "./Claimjumpers.scss";

/**
 * The band's Bandcamp, the landing page's one outbound "go listen" link.
 * Kept in one constant so the hero button and any future mention can't drift.
 */
const BANDCAMP_URL = "https://theclaimjumpers.bandcamp.com";

const Claimjumpers = () => {
  // Scope the front-cover artwork to this route only; removed on unmount so
  // every other page keeps the global grex frontground from App.scss.
  useEffect(() => {
    document.body.classList.add("claimjumpers-page");
    return () => document.body.classList.remove("claimjumpers-page");
  }, []);

  return (
    <>
      <div className="page-container">
        <ClaimjumpersTitle />
        <div className="copy-container">
          <a
            className="claimjumpers-bandcamp"
            href={BANDCAMP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bandcamp
            <span className="claimjumpers-bandcamp__arrow" aria-hidden="true">
              &raquo;
            </span>
          </a>
          <a
            className="claimjumpers-bandcamp"
            href="claimjumpers-back"
            target="_blank"
            rel="noopener noreferrer"
          >
            Play Album Here
            <span className="claimjumpers-bandcamp__arrow" aria-hidden="true">
              &raquo;
            </span>
          </a>
          <p> solo recordings of Brendan O'Keefe </p>
          <p>Cover art by Gwendolyn Stanley</p>
          {/* <div>
            <p>~inspired by ~</p>

            <ul>
              <li>The Swirlies</li>
              <li>David Lynch</li>
              <li>Rocketship</li>
              <li>Broken Water</li>
              <li>Bohren and der Club of Gore</li>
            </ul>
          </div> */}

          {/* <a href="claimjumpers-back">Spotify</a> */}
        </div>
      </div>
    </>
  );
};

export default Claimjumpers;
