import './App.css';
import Home from "./pages/Home";
import ExpenseTracker from "./pages/ExpenseTracker";
import {Link, Routes, Route, Router} from "react-router";


function App() {
    return (
        <article>
            <nav class="navbar navbar-expand-md navbar-light bg-light">
                <Link class="navbar-brand" to="/">Home</Link>
                <Link class="nav-link" to="/tracker">App</Link>
            </nav>

                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/tracker" element={<ExpenseTracker />}/>
                </Routes>
        </article>
    )
}

export default App;