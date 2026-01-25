import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, Lock, AlertTriangle, Clock, Database, Search } from "lucide-react";

export const metadata = {
  title: "Security | SOURCE",
  description: "SOURCE's commitment to securing your data while helping you understand complex ideas instantly.",
};

export default function SecurityPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Security</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              SOURCE is committed to the security of our users and their data while providing AI-powered idea detection
            </p>
          </div>

          {/* Trust indicators */}
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              More than 20k companies choose SOURCE to tell better product stories
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {/* Placeholder for company logos - would typically be actual logos */}
              <div className="text-sm text-gray-500">Trusted by leading companies</div>
            </div>
          </div>

          {/* Security features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">SOC 2 Type II compliance</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our security protocols and AI processing pipelines are top-notch and we undergo rigorous independent auditing to maintain them.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <Lock className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Robust encryption</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We use strong, industry-standard protocols (TLS 1.2+ and AES-256) to keep your data safe and confidential, at rest and in transit.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <AlertTriangle className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Incident response</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We take great care in ensuring SOURCE&apos;s AI detection works accurately for you, but if issues arise we have best-practice processes in place to respond, investigate, and remediate them in a timely manner.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <Clock className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">High availability</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We work hard to keep SOURCE available 100% of the time for instant idea detection. SOURCE&apos;s availability is published in real-time on our <a href="/status" className="text-blue-600 hover:text-blue-800">StatusPage</a> where you can also find our incident history.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <Database className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Data reliability</h3>
              <p className="text-gray-600 dark:text-gray-400">
                SOURCE&apos;s infrastructure investments provide daily backups of AI models, regional backups, and recovery procedures for restoring services in the event of unavoidable failures.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <Search className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Vulnerability management</h3>
              <p className="text-gray-600 dark:text-gray-400">
                SOURCE regularly monitors our AI infrastructure, network, and production systems to identify vulnerabilities that could impact our idea detection capabilities.
              </p>
            </div>
          </div>

          {/* Report security concerns */}
          <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-semibold mb-4">Report security concerns</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Get in touch with our security team to disclose any security vulnerabilities in our AI detection systems.
            </p>
            <a
              href="mailto:security@echo.software?subject=Security%20concern"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#2142E7] to-[#03B5ED] text-white rounded-lg hover:shadow-lg transition-all"
            >
              Talk to us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}