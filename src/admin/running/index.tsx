import RunningForm from "./components/running-form";

export default function Running() {
    return(
        <>
            <div className="text-center w-fit mx-auto mb-8 p-4 rounded-lg bg-yellow-200">
                <h2 className="bg-blue-300 w-2xl text-3xl font-bold mb-2 text-gray-800 dark:text-white">Running Management</h2>
            <div className="bg-green-500 p-4 mb-4 rounded-lg text-center w-fit mx-auto">
                Manage running processes and their configurations.
            </div>
            </div>
            <RunningForm />

        </>
    )
}