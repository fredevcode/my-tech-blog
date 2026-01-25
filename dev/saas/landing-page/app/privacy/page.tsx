import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | SOURCE",
  description: "Privacy Policy for SOURCE - How we protect your data while helping you understand complex ideas.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold text-center mb-12">Privacy Policy</h1>

            <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
              Effective Date: September 3, 2023
            </p>

            <h2>1. Use of the Website</h2>
            <p>This Privacy Policy (&quot;Policy&quot;) outlines how SOURCE (&quot;SOURCE,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) collects, uses, discloses, and protects your personal information when you access and use the SOURCE service (the &quot;Service&quot;). By accessing or using the Service, you consent to the practices described in this Policy.</p>

            <h2>2. Information We Collect</h2>

            <h3>2.1. Personal Information</h3>
            <p>We may collect personal information that you provide voluntarily when you use the Service, including but not limited to your name, email address, and contact information.</p>

            <h3>2.2. Automatically Collected Information</h3>
            <p>We may also collect certain information automatically when you use the Service, including your IP address, browser type, device information, and usage patterns. We may use cookies and similar tracking technologies to collect this information. For video analysis features, we may temporarily process video content to extract insights, but we do not store the original video files.</p>

            <h2>3. How We Use Your Information</h2>

            <h3>3.1. To Provide Services</h3>
            <p>We may use your personal information to provide you with the SOURCE AI detection and analysis services, respond to your inquiries, and fulfill your requests.</p>

            <h3>3.2. To Improve Our Services</h3>
            <p>We may use your information to analyze user trends, improve our AI models for better idea detection and explanation, conduct research, and enhance the quality of the Service.</p>

            <h2>4. Disclosure of Your Information</h2>

            <h3>4.1. Third-Party Service Providers</h3>
            <p>We may share your personal information with third-party service providers who assist us in providing and improving our services. These service providers are obligated to protect your information.</p>

            <h3>4.2. Legal Requirements</h3>
            <p>We may disclose your information when required by law, court order, or government regulation.</p>

            <h2>5. Your Choices</h2>

            <h3>5.1. Opt-Out</h3>
            <p>You may choose to opt-out of receiving promotional emails from us by following the instructions provided in the emails.</p>

            <h3>5.2. Cookies</h3>
            <p>Most web browsers allow you to control cookies through their settings. You can set your browser to refuse all cookies or to indicate when a cookie is being sent.</p>

            <h2>6. Data Security</h2>

            <h3>6.1. Security Measures</h3>
            <p>We implement reasonable security measures to protect your personal information from unauthorized access and disclosure.</p>

            <h2>7. Children&apos;s Privacy</h2>

            <h3>7.1. Children Under 18</h3>
            <p>The Website is not intended for children under the age of 18. We do not knowingly collect personal information from children under 18 without parental consent.</p>

            <h2>8. Changes to this Policy</h2>

            <h3>8.1. Updates</h3>
            <p>We may update this Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. The updated Policy will be posted on the Website with the effective date.</p>

            <h2>9. Contact Us</h2>

            <h3>9.1. Questions</h3>
            <p>If you have any questions or concerns about this Privacy Policy, please contact us at <a href="mailto:privacy@echo.software" className="text-blue-600 hover:text-blue-800">privacy@echo.software</a></p>

            <p className="mt-8">
              By using the Website, you acknowledge that you have read, understood, and agree to this Privacy Policy.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}