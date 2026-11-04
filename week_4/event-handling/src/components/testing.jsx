// If/Else Statement ( used when we want to show completely different screens )
function UserGreeting({ isLoggedIn, user}) {
    if (isLoggedIn) {
        return <h1>Welcome back, {user.name}!</h1>;</h1>
    } else {
        return <h1>Please log in.</h1>;
    }
}

function StatusMessage({ isLoading, error, data }) {
    return (
        <div>
            {isLoading ? (<p>Loading...</p>) : error ? (<p>Error: {error.message}</p>) : (<p>Data loaded successfully!</p>)}
        </div>
    );
}

function Notification({ hasNotifications, count }) {
    return (
        <div>
            {hasNotifications && <span>You have {count} new messages</span>}
            {count > 10 && <span className="urgent">Urgent!</span>}
        </div>
    )


