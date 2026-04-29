export default function AppLogo() {
    return (
        <>
            <div className="ml-1 grid flex-1 text-left text-lg">
                <span className="mb-0.5 truncate leading-tight font-bold text-[#A52A2A]">
                    {import.meta.env.VITE_APP_NAME}
                </span>
            </div>
        </>
    );
}
