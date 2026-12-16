import { Link } from "react-router";
import SupportLayout from "../../components/SupportLayout";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";


const ShippingPolicy = () => {
    return (

        <>

            <Navbar />

            <SupportLayout
                title="Shipping Policy"
                description="Everything you need to know about order shipping and delivery."
            >

                <section>
                    <h2>Order Processing</h2>

                    <p>
                        Orders are processed after confirmation,
                        subject to product availability and payment status.
                    </p>
                </section>


                <section>
                    <h2>Delivery Time</h2>

                    <p>
                        Delivery times may vary depending on your location,
                        product availability and shipping partner.
                    </p>
                </section>


                <section>
                    <h2>Shipping Charges</h2>

                    <p>
                        Any applicable shipping charges will be displayed
                        during checkout before confirming your order.
                    </p>
                </section>


                <section>
                    <h2>Track Your Order</h2>

                    <p>
                        Visit your{" "}
                        <Link
                            to="/my-orders"
                            className="text-sky-400 hover:text-sky-300"
                        >
                            My Orders
                        </Link>
                        {" "}page to view the current status of your order.
                    </p>
                </section>

            </SupportLayout>

            <Footer />

        </>
    );
};

export default ShippingPolicy;