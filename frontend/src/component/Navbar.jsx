function Navbar({ user, onLogout }) {
    return (
        <nav className="navbar">

            <h2>Employee Management</h2>

            <div className="nav-right">
                <span>
                    Welcome, {user?.name}
                </span>

                <button onClick={onLogout}>
                    Logout
                </button>
            </div>

        </nav>
    );
}

export default Navbar;