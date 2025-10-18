import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TableRow {
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: any;
}

interface TableState {
  rows: TableRow[];
  visibleColumns: string[];
  searchQuery: string;
}

const initialState: TableState = {
  rows: [],
  visibleColumns: ["name", "email", "age", "role"],
  searchQuery: "",
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<TableRow[]>) => {
      state.rows = action.payload;
    },
    toggleColumn: (state, action: PayloadAction<string>) => {
      const column = action.payload;
      if (state.visibleColumns.includes(column))
        state.visibleColumns = state.visibleColumns.filter(c => c !== column);
      else state.visibleColumns.push(column);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setRows, toggleColumn, setSearchQuery } = tableSlice.actions;
export default tableSlice.reducer;
