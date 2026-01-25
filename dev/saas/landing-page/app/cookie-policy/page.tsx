import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Cookie Policy | SOURCE",
  description: "Cookie Policy for SOURCE - How we use cookies to enhance your experience with AI-powered idea detection.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h1 className="text-4xl font-bold text-center mb-12">Cookie Policy</h1>

            <h2>Overview</h2>
            <p>This website uses cookies and similar technologies to enhance your browsing experience. This policy explains how we use these technologies and what your rights are.</p>

            <h2>What is a cookie?</h2>
            <p>A cookie is a small text file stored on your computer or mobile device when you visit a website. Cookies are widely used to make websites function properly or more efficiently, as well as to provide information to website owners.</p>

            <h2>How do we use cookies?</h2>
            <p>We use analytics tools to understand how our users interact with SOURCE and our AI-powered idea detection features. This helps us improve our service and provide a better user experience for understanding complex ideas from videos. We collect information such as:</p>
            <ul>
              <li>The features you use</li>
              <li>The time spent analyzing videos</li>
              <li>The type of device and browser used</li>
              <li>How you interact with our AI detection tools</li>
            </ul>

            <h2>Your rights and choices</h2>
            <p>You have the right to choose whether or not to accept cookies. While some cookies are necessary for certain basic site functionalities, you can choose to disable analytics tracking.</p>

            <h3>Manage your cookie preferences</h3>
            <p>You can change your cookie preferences at any time. Your current choice: Tracking declined</p>

            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg my-6">
              <p className="mb-2">Decline tracking Accept tracking</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Note: This is a placeholder for cookie preference controls that would typically be implemented with JavaScript.
              </p>
            </div>

            <h2>Contact us</h2>
            <p>If you have any questions regarding our use of cookies, feel free to contact us.</p>

            <h2>Changes to this policy</h2>
            <p>We reserve the right to modify this cookie policy at any time. Any changes will take effect immediately after the updated policy is posted on this website.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}