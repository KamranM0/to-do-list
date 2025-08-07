import React, { useState } from "react";
import TaskList from "../../components/TaskList";
import Header from "../../components/Header";
import SearchField from "../../components/SearchField";
import { useModal } from "../../hook/useModal";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";

const Tasks: React.FC = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const navigate = useNavigate();
  //group props
  const modalProps = useModal();

  const onSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchInput(e.target.value);

  const onHistoryClick = () => navigate("/history");
  return (
    <>
      <div className="w-full h-full flex flex-col items-center p-[20px] gap-5">
        <Header>
          <SearchField
            searchInput={searchInput}
            onSearchInputChange={onSearchInputChange}
          />
          <Button type="secondary" onClick={onHistoryClick}>
            History
          </Button>
          <Button
            type="primary"
            className=""
            onClick={modalProps.handleModalOpen}
          >
            Add
          </Button>
        </Header>
        <TaskList searchInput={searchInput} modalProps={modalProps} />
      </div>
    </>
  );
};

export default Tasks;
