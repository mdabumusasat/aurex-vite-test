import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home1/Banner";
import About from "../section/home1/About";
import Marquee from "../section/home1/Marquee";
import Service from "../section/home1/Service";
import Projects from "../section/home1/Projects";
import Works from "../section/home1/Works";
import Testimonial from "../section/home1/Testimonial";
import Clients from "../section/home1/Clients";
import Teams from "../section/home1/Teams";
import Award from "../section/home1/Award";
import Faq from "../section/home1/Faq";
import News from "../section/home1/News";
import Cta from "../section/home1/Cta";


function Home1() {
    return (
        <>
        <div className="page-wrapper">
            <Layout>
                <Banner />
                <About />
                <Marquee />
                <Service />
                <Projects />
                <Works />
                <Testimonial />
                <Clients />
                <Teams />
                <Award />
                <Faq />
                <News />
                <Cta />
            </Layout>
        </div>
        </>
    );
}
export default Home1;