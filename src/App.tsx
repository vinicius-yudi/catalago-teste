import { CardStreaming } from "./components/Card";
import { Logo } from "./components/Logo";
import { SearchBar } from "./components/SearchBar";
import "./index.css";

export const App = () => {
  const handleAddToCart = () => {
    alert("Adicionar ao carrinho clicado!");
  };

  return (
    <div className="app-main-view">
      <Logo />
      <SearchBar />
      <h2 className="section-title">Streamings</h2>

      <div className="cards-display">
        <CardStreaming
          title="F1 Live"
          description="Streaming de dados de corrida"
          imageSrc="https://upload.wikimedia.org/wikipedia/commons/7/74/FIA_F1_Austria_2022_Nr._16_Leclerc.jpg"
          dePrice={40.0}
          porPrice={30.0}
          paymentMethod="Cartão de crédito"
          validity="20/09/2024 - 20/12/2024"
          isLive={true}
          onAddToCart={handleAddToCart}
        />
      </div>
    </div>
  );
};

