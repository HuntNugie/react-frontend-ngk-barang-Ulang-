export const Loading = () => {
    return (
        <>
            {/* LOADING */}
            <div
                className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-white"
                id="loader"
            >
                <div className="text-center">
                    <div className="spinner-grow text-primary fs-1" />
                    <div className="spinner-grow text-info fs-1" />
                    <div className="spinner-grow text-primary fs-1" />
                    <p className="mt-4 fw-semibold text-primary">Memuat Sistem Pengelolaan Barang...</p>
                </div>
            </div>
        </>
    );
};
