import { Link } from "react-router";
import SupportLayout from "../../components/SupportLayout";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";

const ReturnsRefunds = () => {
    return (

        <>

        <Navbar/>

            <SupportLayout
                title="Returns & Refunds"
                description="Learn about returning products and requesting refunds."
            >

                <section>
                    <h2>Return Eligibility</h2>

                    <p>
                        Return eligibility depends on the product type,
                        condition and applicable return policy.
                        Damaged or incorrect products should be reported
                        as soon as possible.
                    </p>
                </section>


                <section>
                    <h2>How to Request a Return</h2>

                    <p>
                        Contact our support team with your order ID,
                        product details and reason for returning the item.
                    </p>
                </section>


                <section>
                    <h2>Refund Process</h2>

                    <p>
                        Once your return is approved and verified,
                        eligible refunds will be processed through
                        the applicable payment method.
                    </p>
                </section>


                <section>
                    <h2>Need Assistance?</h2>

                    <p>
                        Visit our{" "}
                        <Link
                            to="/help-center"
                            className="text-sky-400 hover:text-sky-300"
                        >
                            Help Center
                        </Link>
                        {" "}for return and refund-related queries.
                    </p>
                </section>

            </SupportLayout>

            <Footer/>

        </>
    );
};

export default ReturnsRefunds;