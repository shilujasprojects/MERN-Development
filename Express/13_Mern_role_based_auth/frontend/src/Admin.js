import React from 'react';

function Admin(){

    const logout = () => {
        localStorage.clear();  // localStoragil vechaa token and role cleared akkum when logout function is invoked
        window.location.href = "/";     // after clearing move to '/' page
    };

    return (
        <div>
            <h2> Admin Page </h2>
            <button onClick={logout}>Log Out</button>
        </div>
    )

}

export default Admin;