import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./store/index";
import StorePage from "./pages/StorePage";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <StorePage />
      </BrowserRouter>
    </Provider>
  );
}
