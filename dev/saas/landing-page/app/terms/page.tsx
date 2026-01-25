import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | SOURCE",
  description: "Terms and Conditions for using SOURCE - Tap. Detect. Understand. The Shazam of ideas.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold text-center mb-12">Terms and Conditions</h1>

            <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
              Effective Date: September 3, 2023
            </p>

            <p className="mb-8">
              These Terms and Conditions (&quot;Terms&quot;) govern your use of the SOURCE website and services (the &quot;Service&quot;), provided by SOURCE (&quot;SOURCE,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By accessing or using the Service, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, please do not use the Service.
            </p>

            <h2>1. Use of the Website</h2>

            <h3>1.1. Access</h3>
            <p>You must be at least 18 years old to access and use the Website. By using the Website, you represent and warrant that you are of legal age.</p>

            <h3>1.2. Account</h3>
            <p>Some features of the Website may require you to create an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.</p>

            <h3>1.3. Prohibited Activities</h3>
            <p>You agree not to use the Website for any unlawful or unauthorized purpose. You may not:</p>
            <ul>
              <li>a) Violate any applicable laws or regulations.</li>
              <li>b) Infringe upon the rights of others, including intellectual property rights.</li>
              <li>c) Distribute spam or engage in any form of malicious activity.</li>
            </ul>

            <h2>2. Privacy</h2>

            <h3>2.1. Privacy Policy</h3>
            <p>Your use of the Website is also governed by our Privacy Policy, which can be found at <a href="/privacy" className="text-blue-600 hover:text-blue-800">https://meetsponsors.com/privacy</a>. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.</p>

            <h2>3. Intellectual Property</h2>

            <h3>3.1. Ownership</h3>
            <p>All content on the Service, including but not limited to text, graphics, logos, images, software, AI models, and processed video content, is the property of SOURCE and is protected by copyright and other intellectual property laws.</p>

            <h3>3.2. Use of Content</h3>
            <p>You may not reproduce, distribute, modify, or create derivative works from any content on the Website without our prior written consent.</p>

            <h2>4. Disclaimer of Warranties</h2>

            <h3>4.1. No Warranty</h3>
            <p>The Website is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis. We make no representations or warranties regarding the accuracy, completeness, or reliability of the content on the Website.</p>

            <h2>5. Limitation of Liability</h2>

            <h3>5.1. Limitation</h3>
            <p>SOURCE and its affiliates, officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, arising from your use of the AI detection and analysis features.</p>

            <h2>6. Termination</h2>

            <h3>6.1. Termination</h3>
            <p>We reserve the right to terminate or suspend your access to the Website at our sole discretion, without notice and for any reason, including but not limited to your violation of these Terms.</p>

            <h2>7. Governing Law</h2>

            <h3>7.1. Governing Law</h3>
            <p>These Terms are governed by and construed in accordance with the laws of France.</p>

            <h2>8. Contact Information</h2>

            <h3>8.1. Contact Us</h3>
            <p>If you have any questions or concerns about these Terms, please contact us at <a href="mailto:hello@echo.software" className="text-blue-600 hover:text-blue-800">hello@echo.software</a></p>

            <p className="mt-8">
              By using the Website, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}