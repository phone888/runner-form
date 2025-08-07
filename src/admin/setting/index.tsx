import SettingForm from "./components/setting-form";

export default function Traveling() {
  return (
    <>
        <div className="bg-red-400">
    <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-white">Front Domain Management</h2>
            <p>Manage multiple fronted domains with custom settings for each  </p>
        </div>
      <SettingForm />
    </>
  );
}
