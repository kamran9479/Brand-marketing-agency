
import Header from "../../component/Header";
import PortfolioDiv from "./PortfolioDiv";

import { useLoaderData } from "react-router-dom";

const Portfolio = () => {
    const data = useLoaderData()

    return (
        <div className="py-10">

            <section className="text-center">
                <Header title={'Our Best Portfolio'} subTitle={'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, molestias!'}></Header>
            </section>
            {
                data.map(d=> <PortfolioDiv d={d}></PortfolioDiv>)
            }
            



        </div>
    );
};
export default Portfolio;