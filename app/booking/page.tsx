import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import BookingForm from "./_components/BookingForm";
import React from "react";

export const metadata: Metadata = {
  title: "Booking",
  description:
    "Book YMT Lion Dance for your wedding, grand opening, corporate event or Lunar New Year celebration.",
};

const BookingPage = () => {
  return (
    
      <FadeIn className="max-container padding-container flex flex-col my-12"
      >
        <h1 className="bold-32 text-gold-100">Booking</h1>
        <section>
          <div className="max-container padding-container flexCenter  flex-col gap-16 my-12">
            <BookingForm />
          </div>
        </section>
      </FadeIn>

  );
};

export default BookingPage;
