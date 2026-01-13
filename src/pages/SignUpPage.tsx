import { SignUpForm } from "../forms/SignUpForm";

export function SignUpPage({ onNavigateToSignIn }: { onNavigateToSignIn: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Sign Up</h2>
          <p className="mt-2 text-sm text-gray-600">
            Create a new account to get started
          </p>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg">
          <SignUpForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <button
                onClick={onNavigateToSignIn}
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
