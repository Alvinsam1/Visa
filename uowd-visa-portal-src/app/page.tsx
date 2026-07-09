import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Student Visa Application
          </h1>
          <p className="text-lg text-slate-600 max-w-lg mx-auto">
            Complete your visa application in minutes. Save your progress and return whenever you're ready.
          </p>
        </div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-2xl mb-2">⏱️</div>
            <h3 className="font-semibold text-slate-900 mb-1">Takes 10–15 minutes</h3>
            <p className="text-sm text-slate-600">
              Fill out your details and upload documents step by step.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-2xl mb-2">💾</div>
            <h3 className="font-semibold text-slate-900 mb-1">Save anytime</h3>
            <p className="text-sm text-slate-600">
              Your progress is saved locally. Come back to finish whenever.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-2xl mb-2">🔐</div>
            <h3 className="font-semibold text-slate-900 mb-1">Secure & private</h3>
            <p className="text-sm text-slate-600">
              Your data is encrypted and only visible to you and staff.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/apply"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Start Application
          </Link>
          <p className="text-sm text-slate-600 mt-4">
            Already started?{" "}
            <Link href="/track" className="text-blue-600 hover:underline">
              Track your application
            </Link>
          </p>
        </div>

        {/* FAQ section */}
        <div className="mt-20 bg-white rounded-lg p-8 shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Questions?</h2>
          <div className="space-y-4 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-900">What documents do I need?</p>
              <p>You'll be prompted for documents based on your answers. Typically: passport, photo, offer letter, and proof of fees.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Can I edit my application after submitting?</p>
              <p>Contact the visa office for changes. Once submitted, we'll review and update you by email.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">How long does processing take?</p>
              <p>Processing typically takes 2–4 weeks. We'll email you with status updates throughout.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
