import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar.jsx";
import SupportLayout from "../../components/SupportLayout.jsx";


const faqs = [
    {
        question: "How do I place an order?",
        answer: "Browse products, add your favourite items to the cart and proceed to checkout."
    },
    {
        question: "How can I track my order?",
        answer: "Log in to your account and visit the My Orders page to check your order status."
    },
    {
        question: "What payment methods are accepted?",
        answer: "Available payment methods are displayed during checkout."
    },
    {
        question: "How can I cancel my order?",
        answer: "Contact our support team with your order details to request cancellation."
    },
    {
        question: "How can I request a return?",
        answer: "Contact our support team with your order ID and the reason for your return."
    },
    {
        question: "Is my payment secure?",
        answer: "Online payments are processed through Razorpay's payment gateway."
    }
];


const HelpCenter = () => {
    return (
        <>

            <Navbar />

            <SupportLayout
                title="Help Center"
                description="Find quick answers to your shopping-related questions."
            >

                <div className="space-y-3">

                    {faqs.map((faq) => (
                        <details
                            key={faq.question}
                            className="group rounded-xl border border-white/10 bg-white/5 p-4 open:border-sky-400/30"
                        >

                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-200 transition hover:text-sky-400">

                                {faq.question}

                                <span className="text-lg text-sky-400 transition-transform group-open:rotate-45">
                                    +
                                </span>

                            </summary>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                {faq.answer}
                            </p>

                        </details>
                    ))}

                </div>


                {/* Contact Support */}
                <section className="border-t border-white/10 pt-6">

                    <h2>Still need help?</h2>

                    <p>
                        Contact our support team for further assistance.
                    </p>

                    <a
                        href="mailto:support@buynext.com"
                        className="mt-2 inline-block text-sky-400 hover:text-sky-300"
                    >
                        support@buynext.com
                    </a>

                </section>

            </SupportLayout>

            <Footer />
        </>
    );
};

export default HelpCenter;