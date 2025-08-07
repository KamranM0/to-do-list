import React from "react";
import { useGetHistory } from "../../hook/useGetHistory";
import Loading from "../../components/Loading";
import { historyColumns } from "./consts";
import Header from "../../components/Header";
import Table from "../../components/Table";
import { IHistoryItem } from "../../models/history";
import Button from "../../components/Button";
import { useUpdateHistory } from "../../hook/useUpdateHistory";

const History: React.FC = () => {
  const { history, isLoading } = useGetHistory();
  const { updateHistory } = useUpdateHistory();

  if (isLoading) {
    return <Loading />;
  }
  return (
    <div className="w-full h-full flex flex-col items-center p-[20px] gap-5">
      <Header></Header>
      <Table<IHistoryItem> data={history} columns={historyColumns} />
      <Button onClick={() => updateHistory([])} type="delete">
        Clear history
      </Button>
    </div>
  );
};

export default History;
