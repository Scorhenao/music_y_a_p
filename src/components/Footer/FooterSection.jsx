import React from "react";
import FooterMain from "./FooterMain";
import CopyrightRow from "./copyrightRow";
import { SectionBackground } from "../shared/SectionBackground";
const FooterSection = () => {
  return (
    <SectionBackground backgroundColorProps="#000000">
      <div className="container h-20 mt-5">
        <FooterMain />
        <hr />
        <CopyrightRow />
      </div>
    </SectionBackground>
  );
};

export default FooterSection;
