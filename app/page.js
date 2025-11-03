import SignUpForm from "./components/SignUpForm";
import LoginForm from "./components/LoginForm";

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto bg-white dark:bg-gray-900 transition-colors">
      <header className="text-center mb-12 pb-8 border-b-2 border-gray-200 dark:border-gray-700">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Firebase Auth Practice
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Starter code for signup, login, and logout with Firebase and NextJS.
        </p>
      </header>
      <section className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
        <header className="mb-4">
          <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
            User Status
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Demonstrate if a user is logged in or not
          </p>
        </header>
      </section>

      <div>
        <SignUpForm />
        <LoginForm />
      </div>
    </main>
  );
}
