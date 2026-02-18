import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            Dashboard
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-sm text-gray-500">Attendance</h2>
              <p className="mt-2 text-lg font-medium">Absensi Seleksi</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-sm text-gray-500">Participants</h2>
              <p className="mt-2 text-lg font-medium">0 registered</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
