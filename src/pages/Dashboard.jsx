const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">Welcome, {user?.name || "User"}!</h1>
            <p>Role: {user?.role}</p>
        </div>
    );
};

export default Dashboard;
