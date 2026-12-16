import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import SupportLayout from "../../components/SupportLayout";


const TermsOfService = () => {
    return (

        <>

            <Navbar />

            <SupportLayout
                title="Terms of Service"
                description="Please read these terms before using BuyNext."
            >

                <section>
                    <h2>Use of Website</h2>

                    <p>
                        By using BuyNext, you agree to use the website
                        responsibly and provide accurate information
                        when creating an account or placing an order.
                    </p>
                </section>


                <section>
                    <h2>User Accounts</h2>

                    <p>
                        Users are responsible for maintaining the
                        confidentiality of their account credentials
                        and activities performed through their accounts.
                    </p>
                </section>


                <section>
                    <h2>Products and Pricing</h2>

                    <p>
                        Product prices, descriptions and availability
                        may change. Applicable prices will be displayed
                        before order confirmation.
                    </p>
                </section>


                <section>
                    <h2>Orders and Payments</h2>

                    <p>
                        Orders are subject to confirmation,
                        payment verification and product availability.
                    </p>
                </section>


                <section>
                    <h2>Changes to Terms</h2>

                    <p>
                        These terms may be updated when necessary.
                        Any updated terms will be published on this page.
                    </p>
                </section>

            </SupportLayout>

            <Footer />
        </>
    );
};

export default TermsOfService;