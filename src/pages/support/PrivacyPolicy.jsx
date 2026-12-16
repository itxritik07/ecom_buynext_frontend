import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import SupportLayout from "../../components/SupportLayout";


const PrivacyPolicy = () => {
    return (

        <>

            <Navbar />

            <SupportLayout
                title="Privacy Policy"
                description="Understand how BuyNext handles your personal information."
            >

                <section>
                    <h2>Information We Collect</h2>

                    <p>
                        We collect information such as your name,
                        email address, phone number, shipping address
                        and order details when you use our services.
                    </p>
                </section>


                <section>
                    <h2>How We Use Your Information</h2>

                    <p>
                        Your information is used to manage your account,
                        process orders, provide customer support
                        and improve your shopping experience.
                    </p>
                </section>


                <section>
                    <h2>Payment Information</h2>

                    <p>
                        Online payments are processed through Razorpay.
                        Payment information is handled according to
                        the payment provider's privacy and security policies.
                    </p>
                </section>


                <section>
                    <h2>Cookies</h2>

                    <p>
                        Cookies may be used to maintain your login session
                        and support essential website functionality.
                    </p>
                </section>


                <section>
                    <h2>Contact Us</h2>

                    <p>
                        For privacy-related questions, please contact
                        our customer support team.
                    </p>
                </section>

            </SupportLayout>

            <Footer />

        </>
    );
};

export default PrivacyPolicy;