import type { JSX } from "react";
import { getLoggedInUser } from "./features/auth/queries";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./shared/components/layout";
import TweetListPage from "./features/tweets/pages/List";
import SearchListPage from "./features/search/pages/index";
import ProfileViewPage from "./features/profile/pages/View";
import AddTweetForm from "./features/tweets/components/forms/AddTweetForm";
import LoginPage from "./features/auth/pages/loginpage";
import RegisterPage from "./features/auth/pages/registerpage";
import "./App.css";


function ProtectedRoute(props: { children: JSX.Element }) {
  const loggedInUser = getLoggedInUser();


  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  return props.children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<TweetListPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="search" element={<SearchListPage />} />
        <Route path="profile/:userName" element={<ProfileViewPage />} />
        <Route
          path="tweets/add"
          element={
            <ProtectedRoute>
              <AddTweetForm />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}