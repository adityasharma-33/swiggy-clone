import { configureStore } from "@reduxjs/toolkit";
import reactslicer from "./Slice"
const Store = configureStore({
    reducer:{
        slice1 : reactslicer,
    }
})

export default Store