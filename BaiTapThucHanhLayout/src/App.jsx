import Banner from "./component/Banner";
import Footer from "./component/Footer";
import Header from "./component/Header";
import Item from "./component/Item";

function App() {
  return (
    <div>
      <Header />
      <Banner />
      <section className="pt-4">
        <div className="container px-lg-5">
          <div className="row gx-lg-5">
            <Item />
            <Item />
            <Item />
            <Item />
            <Footer />
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
