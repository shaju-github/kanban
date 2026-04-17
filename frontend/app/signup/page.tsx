import SignupForm from '@/components/auth/SignupForm';

export const metadata = { title: 'Create account — CS CRM Team Management' };

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-light flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-1.5 h-8 bg-orange rounded-full" />
            <span className="text-primary font-bold text-2xl tracking-wide">CS CRM Team Management</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-800">Create your account</h1>
          <p className="text-sm text-gray-500 mt-1">Get started with your workspace</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 px-8 py-8">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
