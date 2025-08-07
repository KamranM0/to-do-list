import React from "react";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TaskDetails from "./pages/TaskDetails";
import Tasks from "./pages/Tasks";
import History from "./pages/History";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Tasks />}></Route>
          <Route path=":id" element={<TaskDetails />}></Route>
        </Route>
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
