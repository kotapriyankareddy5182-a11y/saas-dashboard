import { useState } from "react";
import { users } from "../data/users";
import UsersTable from "../components/UsersTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

function Users() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 3;

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * perPage;
  const current = filtered.slice(start, start + perPage);

  return (
    <>
      <SearchBar value={search} onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }} />

      <UsersTable users={current} />

      <Pagination
        total={Math.ceil(filtered.length / perPage)}
        current={page}
        setPage={setPage}
      />
    </>
  );
}

export default Users;
