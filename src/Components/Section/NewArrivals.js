import React from "react";
import SectionHeading from "./SectionHeading/SectionHeading";
import Card from "../Card/Card";
import tshirt from "../assets/tshirt.png";
import Shirts from "../assets/Shirts.png";
import dress from "../assets/dress.png";
import jeans from "../assets/jeans.jpg";
import kurta from "../assets/kurta.jpg";
import Carousel from "react-multi-carousel";
import { responsive } from "../../utils/Section.constants";

const items = [
  { title: "T-Shirt", imagePath: tshirt },
  { title: "Shirt", imagePath: Shirts },
  { title: "Dress", imagePath: dress },
  { title: "Jeans", imagePath: jeans },
  { title: "Kurta", imagePath: kurta },
];

const NewArrivals = () => {
  return (
    <section className="w-full bg-gray-50 py-12">
      {/* Section Heading */}
      <SectionHeading title="✨ New Arrivals" />

      {/* Carousel */}
      <Carousel
        responsive={responsive}
        autoPlay={false}
        swipeable
        draggable
        showDots={true}
        infinite={false}
        partialVisbile={false}
        itemClass="px-4"
        containerClass="pb-8"
        dotListClass="custom-dot-list"
        className="px-6"
      >
        {items.map((it, idx) => (
          <Card
            key={it.title + idx}
            title={it.title}
            imagePath={it.imagePath}
          />
        ))}
      </Carousel>
    </section>
  );
};

export default NewArrivals;
