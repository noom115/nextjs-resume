export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-10 bg-white">

      {/* Header */}
      <header className="text-center border-b pb-6">
        <h1 className="text-4xl font-bold text-gray-900">
          Moontaka Ahmed Snaha
        </h1>

        <p className="text-gray-600 mt-2">
          USA
        </p>

        <p className="text-gray-600">
          moontakaahmed@usf.edu | +13324653687
        </p>

        <p className="text-blue-600">
          https://github.com/noom115
        </p>
      </header>

      {/* Summary */}
      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-3">
          Professional Summary
        </h2>

        <p className="text-gray-700 leading-relaxed">
          Motivated software developer with experience in
          HTML, CSS, JavaScript, React, and Next.js.
          Passionate about creating responsive and
          user-friendly web applications.
        </p>
      </section>

      {/* Education */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-3">
          Education
        </h2>

        <div>
          <h3 className="font-bold">
            Business analytics and information system
          </h3>

          <p>
            University of South Florida, Tampa, FL
          </p>

          <p className="text-gray-500">
            2021 – 2025
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-3">
          Work Experience
        </h2>

        <div className="mb-6">
          <h3 className="font-bold">
            Front-End Developer Intern
          </h3>

          <p className="text-gray-600">
            ABC Software House
          </p>

          <p className="text-gray-500">
            June 2024 – August 2024
          </p>

          <ul className="list-disc pl-6 mt-2">
            <li>
              Built responsive web pages using React.
            </li>

            <li>
              Improved website performance.
            </li>

            <li>
              Collaborated with UI/UX designers.
            </li>
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-3">
          Skills
        </h2>

        <div className="flex flex-wrap gap-3">
          <span className="bg-gray-200 px-3 py-1 rounded">
            HTML
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded">
            CSS
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded">
            JavaScript
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded">
            React
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded">
            Next.js
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded">
            Tailwind CSS
          </span>
        </div>
      </section>

      {/* Projects */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-3">
          Projects
        </h2>

        <div>
          <h3 className="font-bold">
            E-Commerce Website
          </h3>

          <p>
            Developed a full responsive online shopping
            website using React and Firebase.
          </p>
        </div>

        <div className="mt-4">
          <h3 className="font-bold">
            Portfolio Website
          </h3>

          <p>
            Built a personal portfolio using Next.js
            and Tailwind CSS.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-3">
          Certifications
        </h2>

        <ul className="list-disc pl-6">
          <li>Meta Front-End Developer Certificate</li>
          <li>JavaScript Algorithms Certification</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t pt-4 text-center text-gray-500">
        © 2025 Moontaka Ahmed Snaha
      </footer>

    </main>
  );
}