import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Forever is a clothing brand for everyone — men, women, and kids. We
            blend everyday comfort with urban style, so you can wear what feels
            good and looks even better. Whether you're keeping it casual or
            going bold, Streetwear lets you express your style, your way.
          </p>
          <p>
            We’re serious about quality. Every piece is made with care, using
            durable fabrics and attention to detail — because we believe great
            style should last. From stitching to finish, we stand by our
            products and your satisfaction.
          </p>
          <b className="text-gray-800">Our Missionn</b>
          <p>
            Our mission is simple: to make fashion more inclusive, accessible,
            and expressive. We’re here to empower people through style — no
            matter their age, size, or background. At Streetwear, everyone
            deserves to look good and feel confident.
          </p>
        </div>
      </div>
      <div className="mt-35">
        <NewsletterBox />
      </div>
    </div>
  );
};

export default About;
