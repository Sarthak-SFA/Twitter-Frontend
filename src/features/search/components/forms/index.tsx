import { useState } from "react";
import type { UserSearchDto } from "../../../../shared/types/Master";
import { searchAllUsers } from "../../queries";
import type { Column } from "../../../../shared/components/grid";
import { Link } from "react-router-dom";
import TextBox from "../../../../shared/components/forms/textbox";
import Button from "../../../../shared/components/buttons";
import Grid from "../../../../shared/components/grid";

export default function SearchForm() {
  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState<UserSearchDto[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSearch(): Promise<void> {
    try {
      setErrorMessage("No User Found");
      const result = await searchAllUsers(keyword);
      setUsers(result);
    } catch {
      setErrorMessage("Enter a username to search.");
    }
  }

  const columns: Column<UserSearchDto>[] = [
    {
      field: "userName",
      header: "",
      body: (row) => <Link to={`/profile/${row.userName}`}>@{row.userName}</Link>
    },
    {
      field: "name",
      header: ""
    }
  ];

  return (
    <div className="search-card">
      <h2>Search Users</h2>
      <div className="search-bar">
        <TextBox label="Enter Username" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <Button 
        label="Search"
         type="button"
         style={{
            backgroundColor: "#2f20fc",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer"
          }}  onClick={handleSearch} />
      </div>
      {errorMessage && <p className="form-error">{errorMessage}</p>}
      <Grid data={users} columns={columns} />
    </div>
  );
}