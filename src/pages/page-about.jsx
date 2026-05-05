import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import About from "../section/home1/About";
import Award from "../section/home2/Award";
import Service from "../section/home1/Service";
import Teams from "../section/home2/Teams";

function AboutUs() {

    return (
        <>
        <div className="page-wrapper">
            <Layout FooterStyle="two">
                <PageTitle pageName="About Us" />
                <About />
                <Award />
                <Service />
                <Teams />
            </Layout>
        </div>
        </>
    )
}
export default AboutUs